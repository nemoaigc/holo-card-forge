import"./chunk-I4FQNEO6.js";import{a as ho,b as uo,e as vo}from"./chunk-AWRDKU6G.js";import{$a as xo,A as zs,Aa as io,B as Us,Ba as nr,C as Gs,Ca as so,Da as oo,E as J,Ea as no,F as Ue,G as Se,Ga as Ar,H as Wt,Ha as ao,I as Hs,Ia as co,J as qs,Ja as lo,K as Ks,L as Ws,M as js,N as $s,Na as mo,O as Xs,Oa as Et,Va as fo,Wa as po,Xa as go,Y as Ys,Z as sr,_ as or,_a as _o,a as yi,ab as Di,b as re,ba as Rr,bb as yo,c as As,ca as it,d as Fs,db as Fr,e as Br,ea as Ti,eb as bo,f as gt,fa as Ci,g as Es,h as kr,ha as Qs,i as rt,j as he,k as _t,ka as Zs,l as Ls,m as Ce,n as Os,o as xt,p as Vs,q as ie,qa as yt,r as wi,ra as vt,ta as Ft,ua as Js,va as st,wa as eo,x as Mr,xa as to,z as Ns,za as ro}from"./chunk-OGFINP4D.js";import{a as Co}from"./chunk-4FMKNTH6.js";import{a as wo,h as To}from"./chunk-P5NI7FLR.js";import{e as Ps,f as Sr}from"./chunk-XFOYYSYP.js";import{b as Ir}from"./chunk-XRCRXIQD.js";import"./chunk-F3Q4DUOW.js";import{a as Rs}from"./chunk-Q2WBALNZ.js";import{g as ir,k as Ms}from"./chunk-JHHEGWGO.js";import"./chunk-367KAH2U.js";import{b as pt,n as ks}from"./chunk-I2ZM75GX.js";import{a as Ts,j as Dr,p as Ds,q as Ss,r as bi,s as Is,t as Bs,w as Pr}from"./chunk-XXB7WEYN.js";import"./chunk-7UXCF2DN.js";import"./chunk-TRB2O2F4.js";import"./chunk-7PQMMIO2.js";import"./chunk-YWNNKYEG.js";import"./chunk-HSSJOAZK.js";import"./chunk-3TSDBUWL.js";import{A as Cr,C as Cs,E as ne,Q as qt,R as tt,T as ft,V as Xe,W as rr,X as Kt,a as qe,b as At,d as Ke,e as yr,f as vr,g as br,h as wr,n as le,o as Tr,q as Ht,w as fe,x as vi}from"./chunk-E7WXTQDG.js";import"./chunk-EK7ODJWE.js";var Do=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],i=r.times[r.times.length-1];i>t&&(t=i)}return t}};var de=class Er extends Kt{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return Er._empty??=(()=>{let e=new Er({attributes:{}});return e.destroy=Cr,e})()}bounds3D;boundsSphere;get vertexCount(){return $s(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new Wt("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),i="";for(let s=0;s<r.length;s++){let o=r[s],n=e[o];n.instance||(i+=`${o}:${n.format}|`)}return this._attributeKey=i,i}constructor(e){e={...Er.defaultOptions,...e};let{positions:r,uvs:i,normals:s,tangents:o,joints:n,weights:a,colors:c,colors1:l}=e,d=e.shrinkBuffersToFit,h={};if(e.attributes)h=e.attributes;else if(e.interleave)h=js(e,d);else{let u=(m,g,f,_,y)=>{let b=qs(m,g,f,_,y);if(!b)return;let w=new rr({data:b.data,label:`attribute-mesh-${g.toLowerCase().substring(1)}`,shrinkToFit:d,usage:Xe.VERTEX|Xe.COPY_DST});h[g]={buffer:w,format:b.format,stride:b.size*b.data.BYTES_PER_ELEMENT,offset:0}};u(r,"aPosition",3),u(i,"aUV",2),u(s,"aNormal",3,"norm",e.quantizeNormals??!0),u(o,"aTangent",4,"norm",e.quantizeTangents??!0),u(n,"aJoints",4,"int"),u(a,"aWeights",4,"norm"),u(c,"aColor",4,"norm"),u(l,"aColor1",4,"norm")}if(super({attributes:h,indexBuffer:e.indices instanceof rr?e.indices:Xs(e.indices,h,d),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(u=>!!u.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:u,format:m}=Hs(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Ws(u)}else this.bounds3D=new Ce;this.boundsSphere=new Se().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let s=0;s<r.length;s++)r[s].unload();if(super.unload(),e===null&&!this.dynamic)return;let i=this._meshes.items;for(let s=0;s<i.length;s++)i[s]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function So(t){return t.geometry instanceof de}function Lr(t,e){return e===null?null:typeof e=="string"?e==="box"?So(t)?t.geometry.bounds3D:Vs(t,new Ce,!1):e==="geometry"?So(t)?t.geometry:(le("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(le(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof Ce?e:e instanceof Se?e.radius<0?(le("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof de||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(le("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var Si=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var Ii=new Se,be=class Io extends ie{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=de.EMPTY,material:i=Ft.EMPTY,skeleton:s,castShadow:o,receiveShadow:n,billboardMode:a,weights:c,hitVolume:l,width:d,height:h,depth:u,parent:m,...g}={...Io.defaultOptions,...fe(e)};super({label:"Mesh3D",...g}),this._geometry=r,this._material=i,this._updatePlaceholderMask(),this.skeleton=s,o&&(this._enabledPassBits=J.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new Si(c??new Float32Array(r.morphTargetCount))),l!==void 0&&(this.hitVolume=l),d!==void 0&&(this.width=d),h!==void 0&&(this.height=h),u!==void 0&&(this.depth=u),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=Lr(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,i=r>0?new Si(new Float32Array(r)):void 0;this._morph=i;let s=this._view3d;s&&(e&&!i?s._morphedMeshes.remove(this):!e&&i&&s._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===de.EMPTY||this._material===Ft.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&J.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(J.SHADOW):this._disablePassBit(J.SHADOW)}enablePass(e){this._enablePassBit(wi.getOrAllocate(e))}disablePass(e){let r=wi.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(J.TRANSPARENT|J.TRANSMISSION)?r&~J.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new Se;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(Ii.copyFrom(r.boundsSphere),Ii.radius+=r._morphBoundsExpansion,Ii.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,i=this.worldTransform;if(r.writeWorldTransform(e,i.elements64),r.writesSpheres){let s=this._geometry;r.writeBoundingSphere(e,i.elements,0,s,this._morph?s._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,xt(e,"geometry")&&this._destroyGeometry(),xt(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var Po=class Or{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let i=0;i<r.tracks.length;i++)r.tracks[i].valueSize>Or._scratchBuffer.length&&(Or._scratchBuffer=new Float32Array(r.tracks[i].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,i=this.time+e*this.animationSpeed;(i>=r||i<0)&&(this.loop?r>0?(i%=r,i<0&&(i+=r),this._looped=!0):i=0:(i=i<0?0:r,this._completed=!0,this.stop())),this.time=i;let s=this.weight;if(s===0)return;let o=Or._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let l=0;l<n.length;l++){let d=n[l],h=a[l];if(!h)continue;let u=c[l];if(!h.dirty)c[l]=d.evaluate(this.time,u,h.values),h.weight=s,h.dirty=!0;else{c[l]=d.evaluate(this.time,u,o);let m=h.weight+s;m>0&&d.blendInto(h.values,o,s/m),h.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,i=this._trackIndices;for(let s=0;s<e.length;s++){let o=r[s];i[s]=e[s].evaluate(this.time,i[s],o.values),o.binding.apply(o.values)}}};var ke=class{};var Bo=class extends ke{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let i=0;i<r;i++)e[i]=t[i]}};var ko=class extends ke{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var Mo=class extends ke{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],i=t[2],s=t[3],o=e*e+r*r+i*i+s*s;if(o===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(o);this._target.set(e*n,r*n,i*n,s*n)}};var Ro=class extends ke{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Ao=class extends ke{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,i=t[0],s=t[1],o=t[2],n=t[3],a=i*i+s*s+o*o+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=i*c,r[e+1]=s*c,r[e+2]=o*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var Fo=class extends ke{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Eo=class extends ke{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var Lo=class extends ke{apply(){}};function Oo(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let s=t.boneIndex;switch(t.channel){case"position":return new Ro(t.skeleton,s*3);case"quaternion":return new Ao(t.skeleton,s*4);case"scale":return new Fo(t.skeleton,s*3)}}let e=t.target;if(!e)return new Lo;let r=t.channel,i=e[r];return i instanceof re||i instanceof Os?new Eo(i):i instanceof _t||i instanceof Ls?new Mo(i):typeof i=="number"?new ko(e,r):$c(i)?new Bo(i):new Lo}function $c(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var Vo=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var No=class zo{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:i,nodeMap:s,autoUpdate:o,autoPlay:n}={...zo.defaultOptions,...fe(e)};this.target=r,this._nodeMap=s,this._autoUpdate=o,i&&this.addAnimations(i);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,i])=>this._animations.set(r,i)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let i=0;i<e.length;i++)e[i].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let i=this._animations.get(e);if(!i)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=i}let r=this._stateCache.get(e);return r||(r=new Po(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let i=0;i<r.length;i++)e._accumulators[i]=this._getAccumulator(r[i])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,i=this._states,s=i.length;this._updating=!0;for(let a=0;a<s;a++)i[a]._update(r);let o=this._accumulatorList,n=o.length;for(let a=0;a<n;a++){let c=o[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<s;a++)if(i[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let i=0;i<e.length;i++)e[i].playing&&(e[r++]=e[i]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(bi.shared.add(this._onTick,void 0,Ss.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(bi.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let i=r.split("."),s=i.pop(),o=i.join("."),n,a,c=-1;if(this._nodeMap){let h=parseInt(o,10);if(!isNaN(h)){let u=this._nodeMap[h];u&&(u instanceof ie?n=u:(a=u.skeleton,c=u.boneIndex))}}if(!n&&!a){let h=Uo(this.target,o);n=h?.node,a=h?.skeleton,c=h?.boneIndex??-1}let l=Oo({target:n,channel:s,skeleton:a,boneIndex:c}),d=new Vo(l,e.valueSize);return this._accumulators[r]=d,this._accumulatorList.push(d),d}};function Uo(t,e){if(t.label===e)return{node:t};if(t instanceof be&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let i=Uo(r,e);if(i)return i}}function Xc(t,e,r){let i=0,s=r;for(;s-i>1;){let o=i+s>>1;t[o]<=e?i=o:s=o}return i}var jt=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let i=this.valueSize;for(let s=0;s<i;s++)t[s]+=(e[s]-t[s])*r}evaluate(t,e,r){let i=this.times,s=this.values,o=i.length,n=this.valueSize;if(t<=i[0]){if(this.interpolation==="CUBICSPLINE"){let h=n;for(let u=0;u<n;u++)r[u]=s[h+u]}else for(let h=0;h<n;h++)r[h]=s[h];return 0}if(t>=i[o-1]){if(this.interpolation==="CUBICSPLINE"){let h=(o-1)*3*n+n;for(let u=0;u<n;u++)r[u]=s[h+u]}else{let h=(o-1)*n;for(let u=0;u<n;u++)r[u]=s[h+u]}return o-2}for(i[e]>t&&(e=Xc(i,t,e));e<o-1&&i[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let h=e*n;for(let u=0;u<n;u++)r[u]=s[h+u];return e}let c=i[e],l=i[a]-c,d=(t-c)/l;return this.interpolate(e,a,d,l,r),e}interpolate(t,e,r,i,s){let o=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,l=e*a,d=r*r,h=d*r,u=3*d-2*h,m=h-d,g=1-u,f=m-d+r;for(let _=0;_<n;_++){let y=o[c+n+_],b=o[c+n*2+_]*i,w=o[l+_]*i,T=o[l+n+_];s[_]=g*y+f*b+u*T+m*w}}else{let a=t*n,c=e*n;for(let l=0;l<n;l++){let d=o[a+l],h=o[c+l];s[l]=d+(h-d)*r}}}};var Go=class extends jt{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let i=t[0],s=t[1],o=t[2],n=t[3],a=e[0],c=e[1],l=e[2],d=e[3];i*a+s*c+o*l+n*d<0&&(a=-a,c=-c,l=-l,d=-d),t[0]=i+(a-i)*r,t[1]=s+(c-s)*r,t[2]=o+(l-o)*r,t[3]=n+(d-n)*r}interpolate(t,e,r,i,s){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,i,s);let o=s[0],n=s[1],a=s[2],c=s[3],l=1/Math.sqrt(o*o+n*n+a*a+c*c);s[0]*=l,s[1]*=l,s[2]*=l,s[3]*=l}else _t.slerpFlat(s,0,this.values,t*4,this.values,e*4,r)}};var Vr=class extends jt{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,i,s){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,i,s);return}let o=this.values,n=t*3,a=e*3,c=o[n],l=o[n+1],d=o[n+2];s[0]=c+(o[a]-c)*r,s[1]=l+(o[a+1]-l)*r,s[2]=d+(o[a+2]-d)*r}};var Ho=["right","left","top","bottom","front","back"],qo={extension:{type:qe.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return gt(t,".cubemap")},async load(t,e,r){let i=await(await fetch(t)).json(),s=t.substring(0,t.lastIndexOf("/")+1),o=await Promise.all(Ho.map(async c=>{let l=s+i[c];return[c,await r.load({src:l,parser:"texture"})]})),n=Object.fromEntries(o),a=Ir.basename(t,".cubemap");return rt.from({faces:n,label:a})},async unload(t,e,r){let i=t.source.faces,s=Ho.map(o=>i[o]._sourceOrigin);t.destroy(!0),await r.unload(s)}};var Nr={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function zr(t,e){if(e!==3)return t;let r=t.constructor,i=t.length/3,s=new r(i*4),o=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<i;n++){let a=n*3,c=n*4;s[c]=t[a],s[c+1]=t[a+1],s[c+2]=t[a+2],s[c+3]=o}return s}var Pi={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var Yc="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Qc;function Ko(){return Qc??=URL.createObjectURL(new Blob([Yc],{type:"text/javascript;charset=utf-8"}))}var ot,Zc=0,Ur={},$t={};function Wo(t){for(let e in $t)$t[e](new Error(`Draco worker: ${t}`)),delete Ur[e],delete $t[e];ot?.terminate(),ot=void 0}function Jc(){return ot||(ot=new Worker(Ko()),ot.onmessage=t=>{let{id:e,success:r,indices:i,attributes:s,error:o}=t.data;r&&i&&s?Ur[e]?.({indices:i,attributes:s}):$t[e]?.(new Error(o??"Draco decode failed")),delete Ur[e],delete $t[e]},ot.onerror=t=>Wo(t.message||"uncaught error"),ot.onmessageerror=()=>Wo("message deserialization failed"),ot.postMessage({type:"init",jsUrl:Pi.jsUrl,wasmUrl:Pi.wasmUrl})),ot}function jo(t,e){let r=Jc(),i=Zc++;return new Promise((s,o)=>{Ur[i]=s,$t[i]=o,r.postMessage({type:"decode",id:i,bufferViewBytes:t,attributeIds:e},[t])})}async function $o(t,e,r,i){let s=t.bufferViews[i.bufferView],o=e[s.buffer],n=s.byteOffset??0,a=o.slice(n,n+s.byteLength),c={},l=Object.keys(i.attributes);for(let u=0;u<l.length;u++){let m=l[u],g=r.attributes[m];if(g===void 0)continue;let f=t.accessors[g];c[m]={dracoId:i.attributes[m],componentType:f.componentType}}let d=await jo(a,c),h={indices:d.indices};for(let u=0;u<l.length;u++){let m=l[u];if(!d.attributes[m])continue;let g=Nr[m];if(g){let f=d.attributes[m];h[g]=g==="colors"||g==="colors1"?zr(f,t.accessors[r.attributes[m]].type==="VEC3"?3:4):f}else it(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return h}var Bi;function el(){return Bi||(Bi=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),Bi}async function Xo(t,e){let r=t.bufferViews;if(!r)return;let i=await el();await Promise.all(r.map(async s=>{let o=s.extensions?.EXT_meshopt_compression??s.extensions?.KHR_meshopt_compression;if(!o)return;let n=e[o.buffer],a=new Uint8Array(n,o.byteOffset??0,o.byteLength),c=await i.decodeGltfBufferAsync(o.count,o.byteStride,a,o.mode,o.filter??"NONE"),l=e.length;e.push(c.buffer),s.buffer=l,s.byteOffset=0,s.byteLength=o.count*o.byteStride,delete s.extensions?.EXT_meshopt_compression,delete s.extensions?.KHR_meshopt_compression}))}async function Gr(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await Xo(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let i=new Map,s=[];for(let o=0;o<r.length;o++){let n=r[o].buffer;i.has(n)||(i.set(n,s.length),s.push(e[n]))}for(let o=0;o<r.length;o++)r[o].buffer=i.get(r[o].buffer);e.length=0;for(let o=0;o<s.length;o++)e.push(s[o])}var Hr=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!sr.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var tl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},rl={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},qr={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function Yo(t){let e=tl[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=rl[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let i=t.componentType===5126,s=e===3?i?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${s}`}var ki={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},il={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Qo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function nt(t,e,r,i=!1){let s=t.accessors[r];if(s.sparse)return sl(t,e,r);let o=t.bufferViews[s.bufferView],n=e[o.buffer],a=s.componentType,c=ki[a],l=Qo[s.type],d=(o.byteOffset??0)+(s.byteOffset??0),h=il[a],u=l*h,m=o.byteStride??u,g=s.count;if(m===u){let T=new c(n,d,g*l);return i?T.slice():T}let f=new c(n),_=d/h,y=m/h,b=new c(g*l),w=0;for(let T=0;T<g;T++){let D=_+T*y;for(let C=0;C<l;C++)b[w++]=f[D+C]}return b}function sl(t,e,r){let i=t.accessors[r],s=i.sparse,o=i.componentType,n=ki[o],a=Qo[i.type],c=i.count*a,l=new n(c);if(i.bufferView!==void 0){let f=t.bufferViews[i.bufferView],_=(f.byteOffset??0)+(i.byteOffset??0);l.set(new n(e[f.buffer],_,c))}let d=t.bufferViews[s.indices.bufferView],h=ki[s.indices.componentType],u=new h(e[d.buffer],(d.byteOffset??0)+(s.indices.byteOffset??0),s.count),m=t.bufferViews[s.values.bufferView],g=new n(e[m.buffer],(m.byteOffset??0)+(s.values.byteOffset??0),s.count*a);if(a===3)for(let f=0;f<s.count;f++){let _=u[f]*3,y=f*3;l[_]=g[y],l[_+1]=g[y+1],l[_+2]=g[y+2]}else for(let f=0;f<s.count;f++){let _=u[f]*a,y=f*a;for(let b=0;b<a;b++)l[_+b]=g[y+b]}return l}var ol={translation:Vr,rotation:Go,scale:Vr},nl={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function Jo(t,e,r){t.animations&&t.animations.forEach((i,s)=>{let o=[];i.channels.forEach(a=>{let c=i.samplers[a.sampler],l=a.target,d=al(l,c,t,e);d&&o.push(d)});let n=i.name||`anim_${s}`;r.animations[n]=new Do({label:n,tracks:o})})}function Zo(t,e,r){let i=nt(t,e,r);if(i instanceof Float32Array)return i;let s=t.accessors[r],o=i,n=new Float32Array(o.length);if(s.normalized===!0){let a=qr[s.componentType]??1;if(s.componentType===5120||s.componentType===5122)for(let c=0;c<o.length;c++){let l=o[c]*a;n[c]=l<-1?-1:l}else for(let c=0;c<o.length;c++)n[c]=o[c]*a}else n.set(o);return n}function al(t,e,r,i){let s=Zo(r,i,e.input),o=Zo(r,i,e.output),n=`${t.node.toString()}.${nl[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=s.length>0?o.length/s.length:1,l=a==="CUBICSPLINE"?c/3:c;return new jt({label:n,times:s,values:o,interpolation:a,valueSize:l})}return new(ol[t.path]??Vr)({label:n,times:s,values:o,interpolation:a})}function en(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let s=r.perspective;return{fov:s.yfov*yr,near:s.znear,far:s.zfar,mode:0}}let i=r.orthographic;return{orthographicSize:i.xmag,near:i.znear,far:i.zfar,mode:1}})}var ar={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var Lt={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var Mi={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var tn=class extends Ft{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new Mr({});let e=[Mi,Lt,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[Mi,Lt];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(ar),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var rn={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function at(t){let e=Object.entries(t),r=e.filter(([,s])=>s.kind==="colour");class i{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(o){this._material=o,this._data=o.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=Ke.shared.setValue([yt(c[0]),yt(c[1]),yt(c[2])]).toNumber()}}}for(let[s,o]of e){let n;switch(o.kind){case"lane":{let{field:a,lane:c}=o;n={get(){return this._data[a][c]},set(l){let d=this._data[a];d[c]!==Math.fround(l)&&(d[c]=l,this._material.update())}};break}case"scalar":{let{field:a}=o;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[s]},set(a){let c=Ke.shared.setValue(a);this._tints[s]=c.toNumber(),vt(this._colours[s],0,c),this._material.update()}};break;case"texture":{let{slot:a}=o;n={get(){return this._material.textures[a]}},o.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(i.prototype,s,n)}return i}function bt(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var sn=at({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var on="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",nn="normalize(gl_FrontFacing ? vNormal : -vNormal)";function an(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${on}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${on};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${nn}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${nn};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[st,Js]:[st],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var cn=an(!1),ln=an(!0);var Ri={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var hn={name:"iridescence",requires:[st],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var cl=`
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
`;function dn(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${cl}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var Ai=dn({name:"pbrLighting",requires:[st],preLighting:{gpu:`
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
`}});var Kr={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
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
`}}};var un={name:"sheen",requires:[st],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var mn={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var fn={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var pn={name:"transmission",requires:[fn],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var ll=at({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),hl=at({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),dl=at({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),ul=at({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),ml=at({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),fl=at({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),Le=class extends Ft{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:i,transmission:s,clearcoat:o,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),s&&(this._passBit=this._passBit&~J.MATERIAL_PASS_MASK|J.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??Ys,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(rn)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(mn)),i&&(c.iridescence=i.texture??i.thicknessTexture,this._featureBits.push(hn)),s&&(c.transmission=s.texture,c.thickness=s.thicknessTexture,this._featureBits.push(pn)),o&&(c.clearcoat=o.texture,c.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(c.clearcoatNormal=o.normalTexture,this._featureBits.push(ln)):this._featureBits.push(cn)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(un)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(to)):this._featureBits.push(eo)),this._deriveLayoutFromBits([Kr,Lt,...this._featureBits,...this.extraBits],c);let l=this.data;l.pbrParams[0]=t.metallic??0,l.pbrParams[1]=t.roughness??1,l.pbrParams[2]=t.occlusionStrength??1,l.pbrParams[3]=t.ior??1.5,l.normalScale=t.normalScale??1,l.transmissionVolume[2]=1e10;let d=l.attenuationColorIrid;if(vt(d,0,Ke.shared.setValue(16777215)),d[3]=1.3,e){let h=this.emissive=new sn(this);h.color=e.color??16777215,h.strength=e.strength??1}if(r){let h=this.specular=new ll(this);h.color=r.color??16777215,h.factor=r.factor??1}if(i){let h=this.iridescence=new hl(this);h.factor=i.factor??1,h.ior=i.ior??1.3,h.thicknessMaximum=i.thicknessMaximum??400,h.thicknessMinimum=i.thicknessMinimum??0}if(s){let h=this.transmission=new dl(this);h.factor=s.factor??1,h.thickness=s.thickness??0,h.attenuationDistance=s.attenuationDistance??1e10,h.attenuationColor=s.attenuationColor??16777215}if(o){let h=this.clearcoat=new ul(this);h.factor=o.factor??1,h.roughness=o.roughness??0,h.normalScale=o.normalScale??1}if(n){let h=this.sheen=new ml(this);h.color=n.color??16777215,h.roughness=n.roughness??0}if(a){let h=this.anisotropy=new fl(this);h.strength=a.strength??1,h.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,i=this._descriptorByEnvKey[r];if(i)return i;let s=[Kr,e],o=[Kr,e];return t.environment!==null&&(s.push(Ri),o.push(Ri)),s.push(Ai),o.push(Ai),s.push(Lt),o.push(Lt),s.push(...this._featureBits),o.push(...this._featureBits),s.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(s.push(ar),o.push(ar)),i=new Mr({}),i.update({bitsGpu:s,bitsGl:o}),this._descriptorByEnvKey[r]=i,i}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:i,clearcoat:s,sheen:o,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&bt(t),specular:e&&bt(e),iridescence:r&&bt(r),transmission:i&&bt(i),clearcoat:s&&bt(s),sheen:o&&bt(o),anisotropy:n&&bt(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function pl(t){let e=t.pbrMetallicRoughness,r=t.extensions,i=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let s of i){let o=s?.extensions?.KHR_texture_transform;if(o)return o}}var Wr=new Set;function Me(t,e,r){if(!e)return;let i=e.texCoord??0;if(i!==0){let o=`binding:${t}:${i}`;Wr.has(o)||(Wr.add(o),le(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${i}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let s=e.extensions?.KHR_texture_transform?.texCoord;if(s!==void 0&&s!==i){let o=`transform:${t}:${s}`;Wr.has(o)||(Wr.add(o),le(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${i}, transform=${s}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function gl(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;Me("baseColorTexture",r?.baseColorTexture,e),Me("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),Me("normalTexture",t.normalTexture,e),Me("occlusionTexture",t.occlusionTexture,e),Me("emissiveTexture",t.emissiveTexture,e),Me("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),Me("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),Me("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),Me("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),Me("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),Me("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),Me("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),Me("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),Me("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),Me("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function _l(t){let e=t.name??"<unnamed>";Me("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function gn(t){let[e,r]=t.offset??[0,0],[i,s]=t.scale??[1,1],o=t.rotation??0,n=Math.cos(o),a=Math.sin(o);return new wr(i*n,i*a,-s*a,s*n,e,r)}function _n(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function wt(t){return[yt(t[0]),yt(t[1]),yt(t[2])]}function xl(t,e){_l(t);let r={alphaMode:_n(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},i=t.pbrMetallicRoughness;i?.baseColorFactor!==void 0&&(r.baseColor=wt(i.baseColorFactor),r.alpha=i.baseColorFactor[3]),i?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[i.baseColorTexture.index]);let s=i?.baseColorTexture?.extensions?.KHR_texture_transform;return s&&(r.uvTransform=gn(s)),new tn(r)}function yl(t,e){gl(t);let r={alphaMode:_n(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let h={color:wt(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(h.texture=e.textures[t.emissiveTexture.index]),r.emissive=h}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let h=t.pbrMetallicRoughness;h.baseColorFactor!==void 0&&(r.baseColor=wt(h.baseColorFactor),r.alpha=h.baseColorFactor[3]),h.metallicFactor!==void 0&&(r.metallic=h.metallicFactor),h.roughnessFactor!==void 0&&(r.roughness=h.roughnessFactor),h.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[h.baseColorTexture.index]),h.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[h.metallicRoughnessTexture.index])}let i=pl(t);i&&(r.uvTransform=gn(i));let s=t.extensions?.KHR_materials_transmission;if(s){let h={factor:s.transmissionFactor??0};s.transmissionTexture&&(h.texture=e.textures[s.transmissionTexture.index]);let u=t.extensions?.KHR_materials_volume;u&&(h.thickness=u.thicknessFactor??0,h.attenuationDistance=u.attenuationDistance??1/0,h.attenuationColor=wt(u.attenuationColor??[1,1,1]),u.thicknessTexture&&(h.thicknessTexture=e.textures[u.thicknessTexture.index])),r.transmission=h,((h.factor??0)>0||h.texture!==void 0)&&r.alphaMode!=="opaque"&&(le(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let o=t.extensions?.KHR_materials_ior;o&&(r.ior=o.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let h={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},u=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.thicknessTexture=e.textures[m]),r.iridescence=h,u!==void 0&&m!==void 0&&u!==m&&le(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let h={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(h.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(h.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(h.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(h.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=h}let c=t.extensions?.KHR_materials_sheen;if(c){let h={color:wt(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},u=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.roughnessTexture=e.textures[m]),r.sheen=h,u!==void 0&&m!==void 0&&u!==m&&le(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=t.extensions?.KHR_materials_specular;if(l){let h={factor:l.specularFactor??1,color:wt(l.specularColorFactor??[1,1,1])},u=l.specularColorTexture?.index,m=l.specularTexture?.index;u!==void 0&&(h.colorTexture=e.textures[u]),m!==void 0&&(h.texture=e.textures[m]),r.specular=h,u!==void 0&&m!==void 0&&u!==m&&le(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let d=t.extensions?.KHR_materials_anisotropy;if(d){let h={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0},u=d.anisotropyTexture?.index;u!==void 0&&(h.texture=e.textures[u]),r.anisotropy=h}return new Le(r)}function vl(t,e){return t.extensions?.KHR_materials_unlit?xl(t,e):yl(t,e)}function xn(t,e){let r=t.materials??[];r.forEach((i,s)=>{let o=vl(i,e);o.label=i.name,e.materials[s]=o,i.name&&(e.material[i.name]=o)}),t.meshes?.some(i=>i.primitives.some(s=>s.material===void 0))&&(e.materials[r.length]=new Le({metallic:1,roughness:1}))}var bl={directional:0,point:1,spot:2};function yn(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let i=r.spot?.outerConeAngle??Math.PI/4,s=r.spot?.innerConeAngle??0;return{name:r.name,color:wt(r.color??[1,1,1]),intensity:r.intensity,type:bl[r.type],range:r.range??0,coneAngle:i*yr,penumbra:i>0?Math.max(0,Math.min(1,1-s/i)):0}}))}var jr=5126,wl={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function Tl(t,e,r){let i={},s=r.extensions?.KHR_draco_mesh_compression;if(s)Object.assign(i,await $o(t,e,r,s));else{if(r.indices!==void 0){let a=nt(t,e,r.indices);i.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=Nr[a];if(c){let l=r.attributes[a],d=nt(t,e,l),h=t.accessors?.[l];if((c==="colors"||c==="colors1")&&h){i[c]=zr(d,h.type==="VEC3"?3:4);continue}i[c]=d}else it(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=Cl(t,e,r.targets);a&&(i.morphTargets=a)}}let o=r.attributes.TEXCOORD_0;o!==void 0&&t.accessors&&(i.uvs=vn(i.uvs,t.accessors[o]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];i.positions=vn(i.positions,a);let{min:c,max:l}=a;if(c&&l){let d=a.normalized?qr[a.componentType]:1;i.bounds3D=new Ce(new re(c[0]*d,c[1]*d,c[2]*d),new re(l[0]*d,l[1]*d,l[2]*d))}else if(a.componentType!==jr)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return i.topology=wl[r.mode??4],new de(i)}function vn(t,e){return e.componentType===jr||!ArrayBuffer.isView(t)?t:{buffer:new rr({data:e.type==="VEC3"?Ks(t):t,usage:Xe.VERTEX|Xe.COPY_DST}),format:Yo(e)}}function Cl(t,e,r){let i=[],s=0;for(let o=0;o<r.length;o++){let n=r[o].POSITION;if(n===void 0){le(`[@pixi/3d] morph target ${o} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==jr){le(`[@pixi/3d] morph target ${o} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:nt(t,e,n,!0)},l=r[o].NORMAL;if(l!==void 0){let d=t.accessors?.[l];d&&d.componentType!==jr?le(`[@pixi/3d] morph target ${o} has non-float NORMAL deltas; morphing positions only.`):(c.normals=nt(t,e,l,!0),s++)}i.push(c)}if(s>0&&s<i.length){le("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let o of i)o.normals=void 0}return i.length>0?i:void 0}async function bn(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(i,s)=>{let o=await Promise.all(i.primitives.map(a=>Tl(t,e,a))),n=o[0]?.morphTargetCount??0;for(let a=1;a<o.length;a++)o[a].morphTargetCount!==n&&le(`[@pixi/3d] mesh ${s} primitive ${a} has ${o[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[s]=o,i.name&&o.length>0&&(r.geometry[i.name]=o[0])}))}function wn(t,e){t.nodes&&(e.nodes=t.nodes.map((r,i)=>{let s=r.children??[],o={label:r.name||`node_${i}`,children:s};if(r.matrix&&r.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),Dl(r.matrix,o.position,o.rotation,o.scale)):(r.translation&&(o.position=new Float32Array(r.translation)),r.scale&&(o.scale=new Float32Array(r.scale)),r.rotation&&(o.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(o.camera=r.camera),r.mesh!==void 0){o.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;o.materials=n.primitives.map(l=>l.material??a);let c=r.weights??n.weights;c&&(o.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(o.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(o.visible=!1)),r.skin!==void 0&&(o.skin=r.skin),o}))}function Dl(t,e,r,i){let s=t,o=Math.sqrt(s[0]*s[0]+s[1]*s[1]+s[2]*s[2]),n=Math.sqrt(s[4]*s[4]+s[5]*s[5]+s[6]*s[6]),a=Math.sqrt(s[8]*s[8]+s[9]*s[9]+s[10]*s[10]);s[0]*(s[5]*s[10]-s[9]*s[6])-s[4]*(s[1]*s[10]-s[9]*s[2])+s[8]*(s[1]*s[6]-s[5]*s[2])<0&&(o=-o),e[0]=s[12],e[1]=s[13],e[2]=s[14];let c=1/o,l=1/n,d=1/a,h=s[0]*c,u=s[1]*c,m=s[2]*c,g=s[4]*l,f=s[5]*l,_=s[6]*l,y=s[8]*d,b=s[9]*d,w=s[10]*d,T=h+f+w;if(T>0){let D=.5/Math.sqrt(T+1);r[3]=.25/D,r[0]=(_-b)*D,r[1]=(y-m)*D,r[2]=(u-g)*D}else if(h>f&&h>w){let D=2*Math.sqrt(1+h-f-w);r[3]=(_-b)/D,r[0]=.25*D,r[1]=(g+u)/D,r[2]=(y+m)/D}else if(f>w){let D=2*Math.sqrt(1+f-h-w);r[3]=(y-m)/D,r[0]=(g+u)/D,r[1]=.25*D,r[2]=(b+_)/D}else{let D=2*Math.sqrt(1+w-h-f);r[3]=(u-g)/D,r[0]=(y+m)/D,r[1]=(b+_)/D,r[2]=.25*D}i[0]=o,i[1]=n,i[2]=a}function Tn(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var Tt=new he,Sl=new he,Il=new he,cr=new re,lr=new _t,Fi=new re,Pl=new re(1,1,1),Bl=1e-6;function Dn(t,e,r){if(!t.skins){r.skins=[];return}let i=Ml(t.nodes),s=new Map,o=[],n=[],a=t.skins.map(d=>({skinRaw:d,parentNode:Rl(d.joints,i),nodes:[]})),c=d=>{if(d.nodes=Fl(d.skinRaw.joints,d.parentNode,i),!!r.nodes)for(let h of d.nodes){if(Sn(t.nodes,h,s))continue;let u=r.nodes[h];u&&(u.isJoint=!0)}};a.forEach(c);let l=!0;for(;l;){l=!1;for(let d of a){let h=Al(d.parentNode,i,t.nodes,r.nodes);h!==d.parentNode&&(d.parentNode=h,c(d),l=!0)}}for(let{skinRaw:d,parentNode:h,nodes:u}of a){let m=nt(t,e,d.inverseBindMatrices),g=d.joints,f=new Map;u.forEach((C,E)=>f.set(C,E));let _=u.length,y=new Int16Array(_),b=new Int32Array(_);for(let C=0;C<_;C++){let E=u[C],A=i[E];b[C]=E;let x=f.get(A);y[C]=x!==void 0?x:-1}let w=new Int16Array(g.length);for(let C=0;C<g.length;C++)w[C]=f.get(g[C]);let T=u.map(C=>t.nodes?.[C]?.name||`node_${C}`),D=o.findIndex(C=>Cn(C.skeletonNodes,b)&&Cn(C.inverseBindMatrices,m));if(D!==-1){n.push(D);continue}n.push(o.length),o.push({name:d.name,inverseBindMatrices:m,skeletonParent:y,skeletonNodes:b,skeletonJoints:w,skeletonLabels:T,parentNode:h,bindShapeMatrix:kl(g[0],h,i,r.nodes,m)})}if(r.skins=o,r.nodes)for(let d of r.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function kl(t,e,r,i,s){if(t===void 0||!i)return;Tt.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let l=i[c];l&&(l.position?cr.fromArray(l.position):cr.set(0,0,0),l.rotation?lr.fromArray(l.rotation):lr.set(0,0,0,1),Tt.premultiply(Sl.compose(cr,lr,l.scale?Fi.fromArray(l.scale):Pl)))}Tt.multiply(Il.fromArray(s));let o=Tt.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(o[c]-(c%5===0?1:0))<Bl;if(n)return;let a=Tt.determinant();if(!(a===0||!Number.isFinite(a)))return Tt.decompose(cr,lr,Fi),Tt.compose(cr,lr,Fi),new Float32Array(Tt.elements)}function Cn(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function Ml(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,i)=>{r.children?.forEach(s=>{e[s]=i})}),e}function Sn(t,e,r){let i=r.get(e);if(i!==void 0)return i;r.set(e,!1);let s=t?.[e],o=s?.mesh!==void 0;if(!o&&s?.children){for(let n of s.children)if(Sn(t,n,r)){o=!0;break}}return r.set(e,o),o}function Rl(t,e){let r=new Set(t),i;for(let s of t){let o=e[s];if(r.has(o))continue;let n=[];for(let a=o;a!==-1;a=e[a])n.push(a);if(i=i?i.filter(a=>n.includes(a)):n,!i.length)return-1}return i?.[0]??-1}function Al(t,e,r,i){let s=t;for(let o=t;o!==-1;o=e[o]){let n=r?.[o];(n?.mesh!==void 0&&n.skin!==void 0||i?.[o]?.isJoint)&&(s=e[o])}return s}function Fl(t,e,r){let i=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!i.has(a);)i.add(a),a=r[a]}let s=new Map,o=n=>{if(s.has(n))return s.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return s.set(n,a),a};return Array.from(i).sort((n,a)=>o(n)-o(a))}var El={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Pn(t,e,r){t.textures&&t.textures.forEach((i,s)=>{let o=e[i.source],n={...El,...t.samplers?.[i.sampler]},a=o.source.style;a.addressModeU=In(n.wrapS),a.addressModeV=In(n.wrapT),a.magFilter=Ll(n.magFilter),a.minFilter=Ol(n.minFilter),o.source.autoGenerateMipmaps=!(o.source instanceof kr)&&Vl(n.minFilter),r.textures[s]=o,i.name&&(r.texture[i.name]=o)})}function In(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function Ll(t){return t===9728?"nearest":"linear"}function Ol(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function Vl(t){return t!==9728&&t!==9729}async function $r(t,e=[],r=[]){let i={};wn(t,i),Tn(t,i),yn(t,i),en(t,i);let s=new Hr(i);return Jo(t,e,s),Dn(t,e,i),Pn(t,r,s),await bn(t,e,s),xn(t,s),s}function Bn(t){let e=new DataView(t),r=e.getUint32(0,!0),i=e.getUint32(4,!0),s=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(i<2)throw new Error(`Unsupported GLB version: ${i}`);let o,n=[],a=12;for(;a<s;){let c=e.getUint32(a,!0),l=e.getUint32(a+4,!0);if(a+=8,l===1313821514){let d=new TextDecoder().decode(new Uint8Array(t,a,c));o=JSON.parse(d)}else if(l===5130562){let d=t.slice(a,a+c);n.push(d)}a+=c}if(!o)throw new Error("GLB file contains no JSON chunk");return{json:o,buffers:n}}var kn;Tr.register({clear:()=>{kn=void 0}});async function Xr(t,e,r,i){let s=t.images??[],o=[],n=[],a=Array.from(await zl(t,i),async([l,d])=>{let h=s[l];if(h.uri){let u=h.uri.startsWith("data:")?h.uri:e+h.uri;o.push(u),n[l]=await i.load({src:u,parser:d})}else if(h.bufferView!==void 0){let u=await Ul(h.bufferView,h.mimeType,t,await r);o.push(u);try{n[l]=await i.load({src:u,parser:d})}finally{URL.revokeObjectURL(u)}}}),c=(await Promise.allSettled([...a,r])).find(l=>l.status==="rejected");if(c)throw await i.unload(o),c.reason;return{textures:n,urls:o}}var Nl=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function zl(t,e){let r=new Map,i=t.textures??[],s={KHR_texture_basisu:e.parsers.some(o=>o.id==="ktx2"),EXT_texture_avif:i.some(o=>o.extensions?.EXT_texture_avif)&&await(kn??=Fs.test()),EXT_texture_webp:!0};return i.forEach((o,n)=>{let a=o.extensions??{},c=Nl.find(({name:l})=>s[l]&&a[l]);if(c)o.source=a[c.name].source,r.set(o.source,c.parser);else if(o.source!==void 0)r.set(o.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function Ul(t,e,r,i){let s=r.bufferViews[t],o=i[s.buffer],n=new Blob([new Uint8Array(o,s.byteOffset||0,s.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var Mn={extension:{type:qe.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return Br(t,"model/gltf-binary")||gt(t,".glb")},async load(t,e,r){let i=await(await fetch(t)).arrayBuffer(),s=t.substring(0,t.lastIndexOf("/")+1),{json:o,buffers:n}=Bn(i);Gl(o.buffers??[],n),await Gr(o,n);let a=await Xr(o,s,n,r),c=await $r(o,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let i of t.materials)i.destroy();await r.unload(t._imageUrls),t.destroy()}};function Gl(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||le(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var Rn={extension:{type:qe.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return Br(t,"model/gltf+json")||gt(t,".gltf")},async load(t,e,r){let i=await(await fetch(t)).json(),s=t.substring(0,t.lastIndexOf("/")+1),o=(i.buffers||[]).map(async l=>{if(l.uri){if(l.uri.startsWith("data:"))return await(await fetch(l.uri)).arrayBuffer();let d=s+l.uri;return await(await fetch(d)).arrayBuffer()}if(l.extensions?.EXT_meshopt_compression?.fallback===!0||l.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(o).then(async l=>(await Gr(i,l),l)),a=await Xr(i,s,n,r),c=await $r(i,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let i of t.materials)i.destroy();await r.unload(t._imageUrls),t.destroy()}};var Fn=new Float32Array(1),Hl=new Uint32Array(Fn.buffer);function Ei(t,e){if(!(t>0))return 0;Fn[0]=Math.min(t,no);let r=Hl[0],i=(r>>>23&255)-112;if(i<=0)return 0;let s=23-e;return(i<<e|r>>>s&(1<<e)-1)+(r>>>s-1&1)}function ql(t,e,r,i){switch(t){case 0:i[0]=1,i[1]=-r,i[2]=-e;break;case 1:i[0]=-1,i[1]=-r,i[2]=e;break;case 2:i[0]=e,i[1]=1,i[2]=r;break;case 3:i[0]=e,i[1]=-1,i[2]=-r;break;case 4:i[0]=e,i[1]=-r,i[2]=1;break;default:i[0]=-e,i[1]=-r,i[2]=-1}}function Kl(t,e){let r=e>>1;for(let i=0;i<r;i++)for(let s=0;s<r;s++){let o=(i*2*e+s*2)*3,n=o+e*3,a=(i*r+s)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[o+c]+t[o+3+c]+t[n+c]+t[n+3+c])}}function An(t,e){let r=new Uint32Array(e);for(let i=0;i<e;i++)r[i]=(Ei(t[i*3],6)|Ei(t[i*3+1],6)<<11|Ei(t[i*3+2],5)<<22)>>>0;return r}function En(t,e,r){let{width:i,height:s,data:o}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let f=0;f<6;f++){for(let y=0;y<e;y++){let b=(y+.5)/e*2-1;for(let w=0;w<e;w++){let T=(w+.5)/e*2-1;ql(f,T,b,n);let D=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),C=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*i-.5,E=(.5-Math.asin(n[1]/D)/Math.PI)*s-.5,A=Math.floor(C),x=Math.max(0,Math.floor(E)),I=C-A,k=Math.min(1,Math.max(0,E-x)),F=(A%i+i)%i,U=(F+1)%i,se=Math.min(x,s-1)*i,K=Math.min(x+1,s-1)*i,N=(y*e+w)*3;for(let z=0;z<3;z++){let xe=o[(se+F)*3+z]*(1-I)+o[(se+U)*3+z]*I,Pe=o[(K+F)*3+z]*(1-I)+o[(K+U)*3+z]*I;a[N+z]=xe*(1-k)+Pe*k}}}let _=[An(a,e*e)];for(let y=e;y>1;y>>=1)Kl(a,y),_.push(An(a,(y>>1)**2));c.push(new kr({resource:_,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[l,d,h,u,m,g]=c;return rt.from({faces:{right:l,left:d,top:h,bottom:u,front:m,back:g},label:r,mipLevelCount:l.mipLevelCount})}var Wl=new TextDecoder("latin1");function Ln(t){let e=new Uint8Array(t),r=0,i=()=>{let h=r;for(;r<e.length&&e[r]!==10;)r++;let u=Wl.decode(e.subarray(h,r));return r++,u};for(let h=i();h!=="";h=i())if(h.startsWith("FORMAT=")&&h!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${h.slice(7)}"; only 32-bit_rle_rgbe is read.`);let s=/^-Y (\d+) \+X (\d+)$/.exec(i().trim());if(!s)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let o=Number(s[1]),n=Number(s[2]),a=new Float32Array(n*o*3),c=new Uint8Array(n*4),l=n>=8&&n<32768,d=new Float64Array(256);for(let h=1;h<256;h++)d[h]=2**(h-136);for(let h=0;h<o;h++){if(l&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let g=0;for(;g<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let f=e[r++];if(f>128){f-=128;let _=e[r++];for(let y=0;y<f;y++)c[g++*4+m]=_}else for(let _=0;_<f;_++)c[g++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let u=h*n*3;for(let m=0;m<n;m++){let g=d[c[m*4+3]];a[u]=(c[m*4]+.5)*g,a[u+1]=(c[m*4+1]+.5)*g,a[u+2]=(c[m*4+2]+.5)*g,u+=3}}return{width:n,height:o,data:a}}function jl(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var On={extension:{type:qe.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return gt(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let i=Ln(await r.arrayBuffer()),s=e?.data?.faceSize??jl(i.width);return En(i,s,Ir.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var Vn=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:i}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=i.stride,this.offset=e*i.stride,this.fields=i.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let i=this._baseIndex+t;this._store.markDirtyRange(i,i+e-1)}destroy(){this._store=null}};var Nn=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,i=r.items;if(!(t>=0&&e>=0&&t+e<=i.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${i.length} slots).`);if(e===0)return;let s=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(s,s+e-1),r.storeBuffer.writesSpheres)for(let o=t,n=t+e;o<n;o++)r._writeSlotSphere(o)}destroy(){this._batch=null}};var zn=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var Un=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var Yr=0;function Gn(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,i=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,i}var $l={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},Hn=0,qn=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++Hn;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)Kt.prototype.unload.call(r);else Gn(t),Yr++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new zn;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let i=0;i<r.length;i++)this._capture(r[i],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)sr.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let i=t.captures,s=e.buffers;for(let n=0;n<s.length;n++){let a=this._capture(s[n],e,!0);a&&i.push(a)}if(!r)return;let o=r._textures;for(let n=0;n<o.length;n++){if(sr.has(o[n]))continue;let a=this._capture(o[n].source,null,!0);a&&i.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,i=!1;for(let o=this.bodyCount;o<this.count&&!i;o++){let n=this.commands[o];i=n!==t&&n.geometry===r&&n.captures.length>0}let s=i||r._captureTick===this.captureTick;for(let o=0;o<e.length;o++){let n=e[o];if(--n.tailOwners>0||n.generation===this.captureTick){if(!s&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==Yr&&(t._lastTextureDirtyId=Yr,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof Ar)return;let i=r?-1:this.captureTick,s=this._captures.get(t);return s===void 0?(s=new Un(t,i,e),this._captures.set(t,s),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&s.generation!==i&&(s.generation=i,s.geometries&&(s.geometries.length=0)),e&&s.geometries&&!s.geometries.includes(e)&&s.geometries.push(e)),r&&s.tailOwners++,s}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),Gn(t)&&Yr++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++Hn,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let i=e.drawCalls,{bindGroup:s}=r,o=$l;for(let n=0;n<this.count;n++){let a=n*5,c=i[a+1];if(c===0||i[a]===0)continue;let l=this.commands[n];l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=s,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),o.geometry=l.geometry,o.shader=l.shader,o.state=l.state,o.topology=l.topology,o.size=i[a],o.instanceCount=c,o.start=i[a+2],o.baseVertex=i[a+3],o.firstInstance=i[a+4],t.draw(o)}o.geometry=null,o.shader=null,o.state=null}replay(t,e,r,i,s=0,o=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=i;for(let c=s;c<o;c++){let l=this.commands[c];if(l.dead){l.leftOut=!0;continue}l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=a,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),t.drawIndirect({geometry:l.geometry,shader:l.shader,state:l.state,topology:l.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var Xl=/^[A-Za-z][A-Za-z0-9_]*$/,Kn=["vec4<f32>","vec4<u32>","vec4<i32>"];function Wn(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!Xl.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!Kn.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${Kn.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let i=Zs(r),s=new Uint32Array(i.size/4),o=new Float32Array(s.buffer),n={};for(let a of i.elements){let c=a.offset/4,{type:l,value:d}=t[a.name],h=l==="vec4<f32>"?o:s;n[a.name]=c;for(let u=0;u<4;u++)h[c+u]=d[u]}return{struct:r,offsets:n,stride:s.length,defaults:s,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var Yl=()=>{},jn=class extends ao{layout;constructor(t,e,r){let i=Wn(t),s=e+r;super({stride:i.stride,initialSize:s,indexKey:"_instanceStoreIndex",copier:Yl}),this.layout=i,this.allocateBlock({_instanceStoreIndex:-1},s);let{defaults:o,stride:n}=i,a=this.u32Data;for(let c=e;c<s;c++)a.set(o,c*n)}};var $n=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let i=this.count++;i>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[i]=e,this._sortKeys[i]=r,this._uidToLocal.set(t,i),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],i=--this.count;if(e!==i){let s=this.renderableIndices[i],o=this._sortKeys[i],n=this._getUidAtLocal(i);this.renderableIndices[e]=s,this._sortKeys[e]=o,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let i=this.renderableIndices[r];this._setChange(i,1),this._markPending(t,i)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let i=this.items,s=this._sortKeys,o=this.renderableIndices;for(let n=0;n<e;n++)s[n]=t(i[o[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,i=this.renderableIndices,s=this.indices,o=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];s[n]=i[a],o[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,i=this.indices,s=this._sortedKeys;for(let a=0;a<e;a++)s[a]=t(r[i[a]]);let o=e*32,n=0;for(let a=1;a<e;a++){let c=s[a];if(s[a-1]<=c)continue;let l=i[a],d=a-1;do s[d+1]=s[d],i[d+1]=i[d],d--;while(d>=0&&s[d]>c);if(s[d+1]=c,i[d+1]=l,n+=a-1-d,n>o)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let i=this._changes,s=this._localIndices,o=0;for(let g=0;g<this._pendingCount;g++){let f=this._uidToLocal.get(this._pending[g]);if(f===void 0)continue;let _=r[f];(i[_]&2)!==0&&(i[_]&=-3,s[o++]=f)}o>1&&s.subarray(0,o).sort((g,f)=>e[g]-e[f]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,d=this._mergeKeys,h=0,u=0,m=0;for(;;){for(;h<c&&(i[n[h]]&1)!==0;)h++;if(h<c&&(u===o||a[h]<=e[s[u]]))l[m]=n[h],d[m++]=a[h++];else if(u<o){let g=s[u++];l[m]=r[g],d[m++]=e[g]}else break}return m!==t?!1:(this.indices=l,this._mergeIndices=n,this._sortedKeys=d,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,i=r[t];return(i&e)!==0?!1:(r[t]=i|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var Li=new Uint32Array(0),Oi=new Uint32Array(0),Qr=-1,Xn=-2,Vi=64,Ql=60;function Yn(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var Qn=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new qn;drawData=new ho;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new $n(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new uo(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<Ql))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,i=this.records,s=this.view.count,o=e+Vi;this._memberCounts.length<o&&(this._memberCounts=new Uint32Array(o*2),this._left=new Uint8Array(o*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(Qr);for(let c=0;c<e;c++){let l=r[c*5+4],d=c+1<e?r[(c+1)*5+4]:s;n[c]=d-l;for(let h=l;h<d;h++){let u=i[h];u>=a.length&&(a=this._growRows(u+1)),a[u]=c}}this._recordCount=s,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(Qr);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=Qr,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let i=this.commandList;return r>=i.bodyCount?i.releaseTail(i.commands[r]):++this._deadCount*2>i.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,i=this._joining,s=this._rowCommand,o=this._firstEdited,n=0;for(let x=0;x<this._joiningCount;x++){let I=e[i[x]];if(!I||(I._lastRenderPass&r)===0)continue;let k=I._storeIndex;if(k>=s.length&&(s=this._growRows(k+1)),s[k]!==Qr)continue;let F=I._passCache[r];if(!F)return!1;let U=this._find(I,F);if(U<0&&(U=this._record(I,F),U<0))return!1;this._memberCounts[U]++===0&&U<this.commandList.bodyCount&&this._deadCount--,s[k]=Xn-U,i[n++]=k,U<o&&(o=U)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,l=this._memberCounts,d=a.count;for(;a.count>c&&l[a.count-1]===0;)a.count--;let h=a.count;if(o===1/0)return!0;o>h&&(o=h);let u=t.count;Li.length<u&&(Li=new Uint32Array(Math.ceil(u*1.5))),Oi.length<h&&(Oi=new Uint32Array(h*2));let m=Li,g=Oi,f=this.records,_=this._recordCount,y=a.commands,b=this.drawData.drawCalls,w=this._left,T=b[o*5+4],D=T,C=!1;for(let x=o;x<h;x++){let I=y[x],k=l[x],F=b[x*5+4],U=x+1<d?b[(x+1)*5+4]:_;if(b[x*5+4]=D,b[x*5+1]=k,w[x]===0)for(let se=F;se<U;se++)m[D++]=f[se];else{w[x]=0;for(let se=F;se<U;se++){let K=f[se];s[K]>=0&&(m[D++]=K)}}g[x]=D,D=b[x*5+4]+k,I.leftOut&&k>0&&x<c&&(C=!0,I.leftOut=!1),I.dead=k===0}if(D!==u)return!1;for(let x=0;x<n;x++){let I=i[x],k=Xn-s[I];s[I]=k,m[g[k]++]=I}let E=m.subarray(T,u),A=this.glData;if(A.indexStaging){let x=A.indexTexture;x.ensureCapacity(u),f.length<x.data.length&&(A.indexStaging=new Uint32Array(x.data.length),A.indexStaging.set(f.subarray(0,T))),A.indexStaging.set(E,T),A.lastVisibilityDirtyId=-1}else{if(u>T){let x=this.gpuData.instanceBuffer,I=x.ensureSize(u);I!==f&&I.set(f.subarray(0,T)),I.set(E,T),x.upload(u,I!==f?0:T)}C&&this.gpuData.bundleDirtyId++}return this._recordCount=u,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,i=r.length-1,s=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let o=Yn(e.batchKey,s)&i;;o=o+1&i){let n=r[o];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+Vi)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,i=this.commandList.commands[t],s=Yn(i.batchKey,i.textureSetId)&r;for(;e[s]!==0;)s=s+1&r;e[s]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let i=this.commandList,s=i.commands[t];if(r.batchKey!==s.batchKey||t>=i.bodyCount&&this._memberCounts[t]===0)return!1;let o=e.geometry._geometryAtlasAllocation;if(s.geometry!==(o?o.atlas.geometry:e.geometry))return!1;if(o){let a=this.drawData.drawCalls;if(a[t*5]!==o.indexCount||a[t*5+2]!==o.firstIndex)return!1}let n=s.batchBindGroup;return n?s.merged?s.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,i=r.commands,s=r.bodyCount;for(;s<r.count&&this._memberCounts[s]>0;)s++;if(s===r.count){if(s-r.bodyCount===Vi)return-1;r.next(),this._memberCounts[s]=0,this.drawData.ensureCapacity(s+1)[s*5+4]=this._recordCount}let o=this.glData.indexStaging!==null,n=i[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:t.geometry,d=i[s];r.captureTail(d,l,n?a:null),d.geometry=l,d.shader=e.shader,d.globalBindGroup=i[0].globalBindGroup,d.batchBindGroup=n?o?a._getMergedBindGroup():a._getBindGroup():void 0,d.state=Ns(e.batchKey,e.state),d.topology=e.topology,d.batchKey=e.batchKey,d.textureSetId=n?a._textureSetId:0,d.merged=n&&o,d.dead=!1,d.leftOut=!1;let h=this.drawData.drawCalls;return h[s*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,h[s*5+2]=c?c.firstIndex:0,h[s*5+3]=c&&!o?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(s),this._quietFrames=0,s}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var Zl=new Float32Array(4),Zn=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new Se,e=this._batch.storeBuffer,r=e.boundingSpheres,i=this._storeIndex*4;if(!e.writesSpheres||r===null){let s=this.geometry;if(s===void 0)return t.makeEmpty();r=Zl,i=0,co(r,0,e.data,this._storeIndex*24,s,0)}return t.center.set(r[i],r[i+1],r[i+2]),t.radius=r[i+3],t}destroy(){this._batch=null}};var Jl=0,Jn=new he,eh={worldTransform:Jn,_worldVisible:1},Zr=class{uid=++Jl;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??eh,this.storeBuffer=new lo;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,i={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(i,r);let s=[],o=new Uint32Array(r);for(let n=0;n<r;n++)s.push(new Zn(n,this._baseIndex+n,this)),o[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=s,this._dirtyIndices=o,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new jn(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(Jn)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,i=t.elements64,s=e*12;r[s]=i[0],r[s+1]=i[1],r[s+2]=i[2],r[s+3]=i[3],r[s+4]=i[4],r[s+5]=i[5],r[s+6]=i[6],r[s+7]=i[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,i=this.storeBuffer.fl64Data,s=e.elements64,o=r*12;i[o]=s[0],i[o+1]=s[1],i[o+2]=s[2],i[o+3]=s[3],i[o+4]=s[4],i[o+5]=s[5],i[o+6]=s[6],i[o+7]=s[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let i=this._baseIndex+t;e.writeBoundingSphere(i,e.data,i*24,r,0)}get matrices(){return this._matrices??=new Nn(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new Vn(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,i,s,o){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let u=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${u}`)}let{layout:c}=n,l=this._baseIndex+t,d=l*c.stride+a,h=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;h[d]=r,h[d+1]=i,h[d+2]=s,h[d+3]=o,n.markDirty(l)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let i=this._baseIndex+t;this.storeBuffer.u32Data[i*24+17]=e._materialIndex,this.storeBuffer.markDirty(i)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],i=e?1:0;r._worldVisible!==i&&(r._worldVisible=i,this.storeBuffer.writeVisibility(this._baseIndex+t,i),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],i=r._lastRenderPass,s=e&~i,o=i&~e,n=o;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=s;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new Qn({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,s|o&&(this._editsPending=!0),s&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let i=0;i<r.length;i++){let s=r[i];if(s===null)continue;let o=s._storeIndex,n=s.geometry;o<0||n===void 0||t.writeBoundingSphere(o,e,o*24,n,s._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var ea=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(Ti(e*12))}get buffer(){return this._buffer??=new Ar({data:this.data,usage:Xe.STORAGE|Xe.COPY_DST|Xe.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new Ms({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=Ci(this.data.length);return this._textureSource=new Cs({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new ne({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&Qs(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=Ti(r);let i=new Float32Array(r);if(i.set(this.data),this.data=i,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:s,height:o}=Ci(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==s||this._textureSource.height!==o)&&this._textureSource.resize(s,o),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var ta=.01,ra=t=>t>0?t*t:0,ia=t=>{let e=t>ta?t:ta,r=e*e;return r*r},sa=(t,e,r)=>{let i=-r[8],s=-r[9],o=-r[10],n=1/Math.sqrt(i*i+s*s+o*o);t[e+8]=i*n,t[e+9]=s*n,t[e+10]=o*n},th=(t,e,r)=>{let i=t.worldTransform.elements;if(e[r]=i[12],e[r+1]=i[13],e[r+2]=i[14],vt(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,sa(e,r,i);else if(t.type==="point"){e[r+3]=1;let s=t;e[r+7]=ra(s.range),e[r+15]=ia(s.radius)}else if(t.type==="spot"){e[r+3]=2;let s=t;e[r+7]=ra(s.range),e[r+15]=ia(s.radius),sa(e,r,i);let o=s.coneAngle*vr;e[r+11]=Math.cos(o),e[r+12]=Math.cos(o*(1-s.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=go(t)},oa=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){th(t,this.data,this._count*16),this._count++}};var na={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function aa(t,e,r){let i,s=1/0;if(r.type===tt.WEBGPU){let n=r.gpu.device.limits;i=n.maxColorAttachments,s=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;i=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>i)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${i}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let o=0;for(let n=0;n<e.length;n++){let a=na[e[n].format];a&&(o=Math.ceil(o/a[1])*a[1]+a[0])}if(o>s){let n=e.map((a,c)=>{let{label:l,format:d}=a;return`${l??`attachment ${c}`} (${d}, ${na[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${o} bytes per pixel for its colour textures, over WebGPU's limit of ${s}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var ca=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var la=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new ks(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var Jr="depth24plus-stencil8",rh=new Ht,ih={target:null,flipY:!1,frame:null},Ni={},zi=[{texture:ne.EMPTY.source}],Ui={texture:ne.EMPTY.source},ei={target:null,viewport:new Ht,colorSource:null,depthSource:null};function Gi(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var ha=class{_resources=[];_passes=[];_builder;_renderTargetCache=new la;_defaultCacheKey={colors:[{texture:ne.EMPTY.source}],depth:{texture:ne.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&nr(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:pt.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){zs(r);let i=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:i}),r.clearValue&&(this._clearValueById[i._id]=r.clearValue)}}this._builder=new ca(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&Us(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},i={width:0,height:0,format:Jr,label:"cameraTargetDepth"},s=o=>{let{frame:n,source:a}=t.renderTexture;return o.width=Math.max(1,Math.round(n.width*a.resolution)),o.height=Math.max(1,Math.round(n.height*a.resolution)),o};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,s(r))),depth:this._createTransient("depth",()=>(i.antialias=t.renderTexture.source.antialias,s(i))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,i=this._resources[(r?.color??this.sceneColor)._id],s=this._resources[(r?.depth??this.sceneDepth)._id],o=this._liveSource(i,e),n=this._liveSource(s,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==o||a.depthSource!==n){o&&(zi[0].texture=o),n&&(Ui.texture=n),Ni.colors=o?zi:void 0,Ni.depth=n?Ui:void 0;let l=this._renderTargetCache.get(Ni);zi[0].texture=ne.EMPTY.source,Ui.texture=ne.EMPTY.source,a===null?(a={target:l,viewport:new Ht,colorSource:o,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=l,a.colorSource=o,a.depthSource=n)}let c=(i.kind==="transient"?i.texture:null)??(s.kind==="transient"?s.texture:null);return c?Gi(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let i=Dr.getOptimalSize(t,e);r.x=t/i.width,r.y=e/i.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,i){let s=r.defaultTarget.colorTexture.source.resolution,o=t.width??r.viewport.width/s,n=t.height??r.viewport.height/s;return i.width=Math.max(1,Math.round(o*e)),i.height=Math.max(1,Math.round(n*e)),i}_describe(t,e){let r=t==="depth",i=e.scaleMode??(r?"nearest":void 0),s={width:0,height:0,format:Jr,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return i&&(s.scaleMode=i),e.antialias&&(s.antialias=!0),o=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,o,s),s.format=e.format??(r?Jr:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),s}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let i=0;i<this._passes.length;i++){let s=this._passes[i];s.dependsOn.length=0,s.isAnchored=s.record.hasSideEffect,s.attachments=null,s.colorHandles.length=0,s.depthHandle=null,s.sampleAccesses.length=0,s.lastSampleSourceUids.length=0,s.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let i=0;i<this._passes.length;i++){let s=this._passes[i],o=s.record.accesses,n=!1,a=!1;for(let l=0;l<o.length;l++){let d=o[l],h=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let u=t[h]??(t[h]=[]),m=u[u.length-1];m&&m!==s&&!s.dependsOn.includes(m)&&s.dependsOn.push(m),u.push(s),(this._resources[h].kind==="imported"||this._cameraTargetColors.has(h))&&(s.isAnchored=!0)}else{for(let m=0;m<o.length;m++){let g=o[m];if(m!==l&&(g.mode==="write_attachment"||g.mode==="produce")&&g.handle._id===h)throw new Error(`RenderGraph.compile: pass "${s.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${h}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let u=t[h];if(u)for(let m=0;m<u.length;m++){let g=u[m];g!==s&&!s.dependsOn.includes(g)&&s.dependsOn.push(g)}d.mode==="sample"&&(s.sampleAccesses.push(d),s.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[h].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?s.colorHandles.push(d.handle):s.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,s.depthHandle=d.handle,a=!0;else continue;this._resources[h].kind==="transient"&&(e[h]??=s)}if(!n)continue;let c={};if(s.colorHandles.length>0){let l=[];for(let d=0;d<s.colorHandles.length;d++)l.push({texture:ne.EMPTY.source});c.colors=l}s.depthHandle!==null&&(c.depth={texture:ne.EMPTY.source},a&&(c.depthReadOnly=!0)),s.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let i=0;i<this._passes.length;i++){let s=this._passes[i];for(let o=0;o<s.sampleAccesses.length;o++){let n=s.sampleAccesses[o],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${s.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let g=this._passes[m];(g.pass.condition?.(t)??!0)&&(g.candidateTick=e,r.push(g))}if(r.length===0)return;let i=this._resolveStack;i.length=0;for(let m=0;m<r.length;m++){let g=r[m];g.isAnchored&&(g.neededTick=e,i.push(g))}for(;i.length>0;){let m=i.pop().dependsOn;for(let g=0;g<m.length;g++){let f=m[g];f.candidateTick!==e||f.neededTick===e||(f.neededTick=e,i.push(f))}}for(let m=0;m<this._passes.length;m++){let g=this._passes[m];g.neededTick===e&&this._activePasses.push(g)}let s=this._activePasses.length;for(;this._acquireAt.length<s;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<s;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let o=this._resources.length;this._firstUseByResId.length<o&&(this._firstUseByResId=new Int32Array(o),this._lastUseByResId=new Int32Array(o),this._firstWriterByResId=new Int32Array(o),this._lastWriterByResId=new Int32Array(o),this._lastWrittenHandleByResId.length=o,this._depthResolvedAtByResId=new Int32Array(o));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,d=this._lastWrittenHandleByResId,h=this._depthResolvedAtByResId;n.fill(-1,0,o),a.fill(-1,0,o),c.fill(-1,0,o),l.fill(-1,0,o),h.fill(-1,0,o);for(let m=0;m<s;m++){let g=this._activePasses[m].record.accesses;for(let f=0;f<g.length;f++){let _=g[f],y=_.handle._id,b=this._resources[y];if(b.kind==="transient"&&(n[y]===-1&&(n[y]=m),a[y]=m),_.mode==="write_attachment"||_.mode==="produce")c[y]===-1&&(c[y]=m),l[y]=m,b.type==="color"&&(d[y]=_.handle);else if(_.mode==="sample"&&_.handle._kind==="depth"&&b.kind==="transient"&&l[y]!==-1&&b.describe(t).antialias){let w=l[y],T=this._depthResolveByResId[y]._id;h[y]!==w&&(h[y]=w,this._activePasses[w].depthResolves.push(_.handle),n[T]===-1&&(n[T]=w)),a[T]=m}else _.mode==="sample"&&_.handle._kind==="color"&&b.kind==="transient"&&l[y]!==-1&&!this._activePasses[l[y]].resolvesColor&&b.describe(t).antialias&&(this._activePasses[l[y]].resolvesColor=!0)}}for(let m=0;m<o;m++){let g=n[m];g!==-1&&(this._acquireAt[g].push(m),this._releaseAt[a[m]].push(m));let f=l[m];f!==-1&&this._resources[m].type==="color"&&this._activePasses[f].finishedColors.push(d[m])}let u=this._camerasSeen;u.clear();for(let m=s-1;m>=0;m--){let g=this._activePasses[m],f=g.pass.camera;if(!f?.renderTexture||u.has(f))continue;let _=this._cameraTarget(f);l[_.color._id]===m&&(u.add(f),g.copyCameras.push(f),g.finishedColors.push(_.texture))}}prepareCameras(t){Di(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(xo(r,t),Di(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,i=this._savedBind=e.renderTarget.getBindState(this._savedBind),s=i.target,o=!!i.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,o),c=a!==(e.type===tt.WEBGL);t.defaultFrontFaceInverted=a;for(let l=0;l<this._activePasses.length;l++)this._activePasses[l].pass.prepare?.(t);for(let l=0;l<this._activePasses.length;l++){let d=this._activePasses[l],{pass:h}=d,u=this._acquireAt[l];for(let x=0;x<u.length;x++){let I=this._resources[u[x]],k=I.describe(t),F=Dr.getOptimalTexture(k);k.label&&(F.source.label=k.label),I.texture=F}let{target:m,flipY:g,frame:f}=this._resolveTarget(d,l,t,c,o);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=s,n.clear=pt.NONE,n.frame=Et(t.view3d.camera).frame,n.flipY=o,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let x=this._resolveClear(d,l);if(n.target=m,n.clear=x,n.frame=f??void 0,n.flipY=g,e.renderTarget.bind(n),(x&pt.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,f){let I=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=Gi(f,I,rh)}}let _=d.sampleAccesses,y=d.lastSampleSourceUids;for(let x=0;x<_.length;x++){let I=_[x],k=I.binding,F=I.handle;F._kind==="depth"&&this._depthResolvedAtByResId[F._id]!==-1&&(F=this._depthResolveByResId[F._id]);let U=this._bindResource(F,t);k.group.setResource(U,k.slot),k.styleSlot!==void 0&&k.group.setResource(U.style,k.styleSlot);let se=U,K=se?.source?.uid??se?.uid??-1;if(K!==y[x]&&(y[x]=K,e.type===tt.WEBGPU&&h.bit!==void 0)){let N=t.view3d._meshBatches;for(let z=0;z<N.length;z++){let xe=N[z].drawLists[h.bit];xe&&xe.gpuData.bundleDirtyId++}}}let b=m!==null&&h.camera&&h.camera!==t.view3d.camera?h.camera:null,w=b&&_o(b,t,t.activeViewport,this.resolution);if(b===null)h.render(t);else if(w){let x=t.activeViewport;r.setViewport(w),t.activeViewport=w,h.render(t),t.activeViewport=x,r.setViewport(x)}let T=d.depthResolves;for(let x=0;x<T.length;x++)this._resolveDepth(d,T[x],m,r,t);let D=T.length>0;!D&&d.resolvesColor&&(r.resolveColor(),D=!0);let C=d.copyCameras;for(let x=0;x<C.length;x++){let I=C[x],k=I.renderTexture,F=this._drawTarget(I,t),U=k.source.format;this._cameraTargetFormat(I)===U?r.copyColor(F,k,t):(!D&&F.target.colorTexture.source.antialias&&(r.resolveColor(),D=!0),r.outputColor(F,k,t,nr(U)?null:t.view3d.toneMapping))}let E=d.finishedColors;for(let x=0;x<E.length;x++){let I=E[x],k=this.getTexture(I,t).source;!D&&k.antialias&&this._resources[I._id].kind==="transient"&&!this._cameraTargetColors.has(I._id)&&(r.resolveColor(),D=!0),k.autoGenerateMipmaps&&r.generateMips(I,t)}let A=this._releaseAt[l];for(let x=0;x<A.length;x++){let I=this._resources[A[x]];Dr.returnTexture(I.texture),I.texture=null}}e.renderTarget.bind(i),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let i=this._resources[t._id];return i.cachedDepthViewSource!==r&&(i.cachedDepthView?.destroy(),i.cachedDepthView=new Rs(r,{aspect:"depth-only"}),i.cachedDepthViewSource=r),i.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let i=r.getter(e);if(i instanceof ne)return i;let s=i.source;return(!r.cachedTexture||r.cachedTexture.source!==s)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new ne({source:s})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let i=this._passes[r];if(i.colorHandles.length<2)continue;let s=[];for(let o=0;o<i.colorHandles.length;o++){let n=this._resources[i.colorHandles[o]._id];s.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}aa(i.pass.name,s,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],i={width:0,height:0,format:Jr,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",s=>{let o=r.describe(s);return i.width=o.width,i.height=o.height,i.format=o.format,i.label??=`${o.label??"depthTransient"}Resolve`,i})}_resolveDepth(t,e,r,i,s){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:o,source:n}=this.getTexture(e,s),a=this.getTexture(this._depthResolveByResId[e._id],s);ei.target=r,Gi(o,n.resolution,ei.viewport),i.copyDepth(ei,a,s),ei.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,i,s){let o=ih,n=t.attachments;if(n===null)return o.target=null,o.flipY=s,o.frame=null,o;let a=t.colorHandles,c=!1,l=null,d=s;if(n.colors)for(let h=0;h<a.length;h++){let u=a[h]._id,m=this._resources[u],g=this._attachmentSource(m,r);l===null&&m.kind==="transient"&&(l=m.texture.frame,d=this._cameraTargetColors.has(u)?s:i),n.colors[h].texture!==g&&(n.colors[h].texture=g,c=!0)}if(t.depthHandle!==null){let h=this._resources[t.depthHandle._id],u=this._attachmentSource(h,r);l===null&&h.kind==="transient"&&(l=h.texture.frame,d=i),n.depth.texture!==u&&(n.depth.texture=u,c=!0)}return o.flipY=d,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),o.target=t.cachedTarget,n.colors&&o.target!==r.defaultTarget&&this._setColorAttachments(o.target,t,e),o.frame=l,o}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:i,source:s}=this.getTexture(t,e),o=.5/s.pixelWidth,n=.5/s.pixelHeight;r[0]=o,r[1]=n,r[2]=i.width/s.pixelWidth-o,r[3]=i.height/s.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,i=this._defaultCacheKey;i.colors[0].texture===e&&i.depth.texture===r||(i.colors[0].texture=e,i.depth.texture=r,this._renderTargetCache.addToCache(i,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let i=t.colorAttachments,s=i.length>1;for(let o=0;o<i.length;o++){let n=i[o],a=e.colorHandles[o]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),s){let l=this._effectiveLoadOp(a,r);n.loadOp!==l&&(n.loadOp=l)}}}_resolveClear(t,e){let r=t.record.accesses,i=!1,s=!1;for(let o=0;o<r.length;o++){let n=r[o];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?i=!0:n.handle._kind==="depth"&&(s=!0))}return i&&s?pt.ALL:i?pt.COLOR:s?pt.DEPTH:pt.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,i=e.uid,s=r?r.uid:-1,o=this._lastColorUid!==-1&&i!==this._lastColorUid,n=this._lastDepthUid!==-1&&s!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(o||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=ne.EMPTY.source,this._defaultCacheKey.depth.texture=ne.EMPTY.source),this._lastColorUid=i,this._lastDepthUid=s,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let i=e[r];if(this._resources[i.handle._id].kind!=="transient")continue;let s=i.binding,o=i.handle._kind==="depth"?Rr:ne.EMPTY.source;s.group.setResource(o,s.slot),s.styleSlot!==void 0&&s.group.setResource(ne.EMPTY.source.style,s.styleSlot)}}}};var da={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},Hi={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},ua=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,ma={vertex:ua,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},fa={vertex:ua,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function pa(){let e=[],r=i=>{let s=[0,1,2,0,2,3];for(let o=0;o<s.length;o++){let n=i[s[o]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new Kt({attributes:{aPosition:e}})}function ga(){let t=new Pr;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var _a=`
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
`,sh={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${_a}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:ma},oh={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${_a}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:fa},xa=class extends Ue{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:J.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=pa(),this._state=ga(),this._cubeBindGroup=new qt({uCube:or.source,uCubeSampler:or.source.style}),this._gradientUniforms=new ft({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new qt({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let i,s,o,n=null;r instanceof rt?(i=da,n=io(!nr(r.source.format)),s=sh,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),o=this._cubeBindGroup):(i=Hi,s=oh,typeof r=="number"?(vt(this._skyColor,0,Ke.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):yo(r,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==i||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[i];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,s),this._cachedToneBit=a,this._cachedBackgroundBit=i,this._cachedDecodeBit=n,i===Hi&&(this._cubeBindGroup.setResource(or.source,"uCube"),this._cubeBindGroup.setResource(or.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Et(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var Ct=class extends Ue{_forward;cullResults=new vo;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&J.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let i=e[r].drawLists[this.bit];if(i&&i.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var ya=class extends Ct{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:J.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var va=class extends Ue{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:J.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var ba=class extends Ue{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:J.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===tt.WEBGL&&!r.backBuffer.useBackBuffer&&it(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var wa=class extends Ue{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:J.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var Ta=class extends Ct{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:J.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var Ca=class extends Ct{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:J.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var Da=class extends Ct{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:J.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var Sa={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var qi={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var Ia={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var Pa={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var Ba={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var ka={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Ma=24;function nh(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let i=t.splits;e[r+20]=i?.[0]??1e30,e[r+21]=i?.[1]??1e30,e[r+22]=i?.[2]??1e30,e[r+23]=i?.[3]??1e30}var Ra=class{data=new Float32Array(po*Ma);_count=0;get count(){return this._count}reset(){this._count=0}add(t){nh(t,this.data,this._count*Ma),this._count++}};var ah=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function Aa(t,e){return e==="rgba8unorm"&&t.type===tt.WEBGL?!1:ah.has(e)}var Ot=class Fa{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new re,this.direction=r!==void 0?r:new re(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new Fa().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new re,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new re;let i=e.x-this.origin.x,s=e.y-this.origin.y,o=e.z-this.origin.z,n=i*this.direction.x+s*this.direction.y+o*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,i=e.y-this.origin.y,s=e.z-this.origin.z,o=r*this.direction.x+i*this.direction.y+s*this.direction.z;if(o<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*o,a=this.origin.y+this.direction.y*o,c=this.origin.z+this.direction.z*o,l=n-e.x,d=a-e.y,h=c-e.z;return l*l+d*d+h*h}intersectSphere(e,r){let i=this.intersectSphereT(e);return i===-1?null:this.at(i,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,i=e.center.y-this.origin.y,s=e.center.z-this.origin.z,o=r*this.direction.x+i*this.direction.y+s*this.direction.z,n=r*r+i*i+s*s-o*o,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),l=o-c,d=o+c;return d<0?-1:l<0?d:l}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?(r||=new re,r.copyFrom(this.origin)):null;let s=-e.distanceToPoint(this.origin)/i;return s<0?null:this.at(s,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let i=this.intersectBoxT(e);return i===-1?null:this.at(i,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,i=1/this.direction.y,s=1/this.direction.z,o=this.origin,n,a,c,l,d,h;return r>=0?(n=(e.min.x-o.x)*r,a=(e.max.x-o.x)*r):(n=(e.max.x-o.x)*r,a=(e.min.x-o.x)*r),i>=0?(c=(e.min.y-o.y)*i,l=(e.max.y-o.y)*i):(c=(e.max.y-o.y)*i,l=(e.min.y-o.y)*i),n>l||c>a||((c>n||Number.isNaN(n))&&(n=c),(l<a||Number.isNaN(a))&&(a=l),s>=0?(d=(e.min.z-o.z)*s,h=(e.max.z-o.z)*s):(d=(e.max.z-o.z)*s,h=(e.min.z-o.z)*s),n>h||d>a)||((d>n||Number.isNaN(n))&&(n=d),(h<a||Number.isNaN(a))&&(a=h),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var Xt=class Ea{x=0;y=0;static get shared(){return Ki.x=0,Ki.y=0,Ki}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new Ea(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,i=this){return i.x=this.x+e.x*r,i.y=this.y+e.y*r,i}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,i=this){return i.x=yi(this.x,e.x,r.x),i.y=yi(this.y,e.y,r.y),i}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let i=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*i,r.y=this.y*i,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,i=this.y-e.y;return Math.sqrt(r*r+i*i)}distanceToSquared(e){let r=this.x-e.x,i=this.y-e.y;return r*r+i*i}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let i=this.x,s=this.y,o=e.elements;return r.x=o[0]*i+o[3]*s+o[6],r.y=o[1]*i+o[4]*s+o[7],r}rotate(e,r=this){let i=Math.cos(e),s=Math.sin(e),o=this.x,n=this.y;return r.x=o*i-n*s,r.y=o*s+n*i,r}rotateAround(e,r,i=this){let s=Math.cos(r),o=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return i.x=n*s-a*o+e.x,i.y=n*o+a*s+e.y,i}},Ki=new Xt;function La(){return{point:new re,normal:new re,uv:new Xt,distance:-1,triangleIndex:-1}}function Yt(){return{target:null,point:new re,localPoint:new re,normal:new re,uv:new Xt,distance:-1,triangleIndex:-1}}function Oa(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Va(t,e,r,i=1/0){if(e.topology!=="triangle-list")return-1;let s=e.bounds3D,o=t.intersectBoxT(s);if(o===-1||o>=i&&!s.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,l=c?c.data:null,d=l?l.length/3:a.length/9,h=t.origin.x,u=t.origin.y,m=t.origin.z,g=t.direction.x,f=t.direction.y,_=t.direction.z,y=i,b=-1,w=0,T=0,D=0,C=0,E=0;for(let I=0;I<d;I++){let k=l?l[I*3]:I*3,F=l?l[I*3+1]:I*3+1,U=l?l[I*3+2]:I*3+2,se=a[k*3],K=a[k*3+1],N=a[k*3+2],z=a[F*3],xe=a[F*3+1],Pe=a[F*3+2],kt=a[U*3],zt=a[U*3+1],Ut=a[U*3+2],O=z-se,V=xe-K,G=Pe-N,Z=kt-se,ee=zt-K,ue=Ut-N,ve=f*ue-_*ee,He=_*Z-g*ue,Ze=g*ee-f*Z,Te=O*ve+V*He+G*Ze;if(Te>-1e-7&&Te<1e-7)continue;let Re=1/Te,Ve=h-se,Be=u-K,je=m-N,B=Re*(Ve*ve+Be*He+je*Ze);if(B<0||B>1)continue;let pe=Be*G-je*V,$e=je*O-Ve*G,oe=Ve*V-Be*O,ye=Re*(g*pe+f*$e+_*oe);if(ye<0||B+ye>1)continue;let ae=Re*(Z*pe+ee*$e+ue*oe);ae<1e-7||ae>=y||(y=ae,b=I,w=B,T=ye,D=V*ue-G*ee,C=G*Z-O*ue,E=O*ee-V*Z)}if(b<0)return-1;let A=Math.sqrt(D*D+C*C+E*E);A>0?r.normal.set(D/A,C/A,E/A):r.normal.set(0,0,0),r.point.set(h+g*y,u+f*y,m+_*y),r.distance=y,r.triangleIndex=b;let x=e.attributes.aUV?.buffer.data;if(x instanceof Float32Array&&l){let I=l[b*3],k=l[b*3+1],F=l[b*3+2],U=1-w-T;r.uv.x=x[I*2]*U+x[k*2]*w+x[F*2]*T,r.uv.y=x[I*2+1]*U+x[k*2+1]*w+x[F*2+1]*T}else if(x instanceof Float32Array){let I=b*3,k=b*3+1,F=b*3+2,U=1-w-T;r.uv.x=x[I*2]*U+x[k*2]*w+x[F*2]*T,r.uv.y=x[I*2+1]*U+x[k*2+1]*w+x[F*2+1]*T}else r.uv.x=w,r.uv.y=T;return y}function Na(t){if(t instanceof Se){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof Ce||t instanceof de){let{min:e,max:r}=t instanceof de?t.bounds3D:t,i=Math.max(e.x*e.x,r.x*r.x),s=Math.max(e.y*e.y,r.y*r.y),o=Math.max(e.z*e.z,r.z*r.z);return i+s+o}return t.boundingRadiusSq}function za(t,e,r,i=1/0){if(e instanceof Ce){let s=t.intersectBoxT(e);return s===-1?-1:(t.at(s,r.point),r.distance=s,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,s)}if(e instanceof Se){let s=t.intersectSphereT(e);return s===-1?-1:(t.at(s,r.point),r.distance=s,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,s)}return e instanceof de?Va(t,e,r,i):e.raycast(t,r)}var Vt={};function ct(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:Vt,hit:Yt(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,Ua)),r}var Ua={hit3D:{configurable:!0,get(){let t=ct(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=ct(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=ct(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(Ps.prototype,Ua);var qa=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],Ga=200,ch=6e4,Ka=Object.create(null);for(let t of[...qa,"mouseover","mouseout","wheel"])t.endsWith("outside")||(Ka[t]={onKey:"on"+t,captureKey:t+"capture"});function Ge(t,e,r){let i=t,s=t._events[e];if(s)if("fn"in s)s.once&&i.removeListener(e,s.fn,void 0,!0),s.fn.call(s.context,r);else for(let o=0,n=s.length;o<n&&!r.propagationImmediatelyStopped;o++)s[o].once&&i.removeListener(e,s[o].fn,void 0,!0),s[o].fn.call(s[o].context,r)}var lh=0,hh=1,Ha=2,Wi=3;function Ye(t,e){return t[e]}var $i=!1;Tr.register({clear:()=>{$i=!1}});function ji(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var Wa=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=Vt;_movePick3D=null;_cursorFallback;_lastHit=Yt();_raycastHit=Yt();_scratchWorldRay=new Ot;_scratchGlobal=new Xt;_scratchLocalRay=new Ot;_scratchNormalMatrix=new he;_scratchWorldPoint=new re;_scratchCenter=new re;_scratchHit=La();_scratchClipRay=new Ot;_scratchClipPoint=new re;constructor(t){this._view=t,t.eventMode="static";for(let e of qa)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=Vt,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!$i&&Sr.defaultEventMode!==void 0&&($i=!0,Sr.defaultEventMode!=="passive"&&le(`The renderer eventMode default ('${Sr.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,i=r.width,s=r.height,o=(t+r.anchor.x*i)/i,n=(e+r.anchor.y*s)/s;return o>=0&&o<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,i=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(i.x,i.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let s=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,s)?(e||(this._raycastHit=Yt()),s):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let i=this._interactiveList,s=i.pop();s!==t&&(i[r]=s,s._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,i=t.origin.x,s=t.origin.y,o=t.origin.z,n=this._clipVolumeCount>0?++lh:0,a=1/0,c=null,l=null,d=!1;for(let h=0;h<r.length;h++){let u=r[h],m=u._hitVolumeResolved??u._getDefaultHitVolume();if(!m||u._worldVisible===0)continue;let g=u.worldTransform.elements;this._scratchCenter.set(g[12],g[13],g[14]);let f=Na(m)*u._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>f||n!==0&&!this._passesClipPrefilter(u,t,n))continue;let _=this._toLocalRay(t,u._getInverseWorldTransform());if(za(this._scratchLocalRay,m,this._scratchHit,a*_)<0)continue;this._scratchHit.point.applyAffineMatrix4(u.worldTransform,this._scratchWorldPoint);let y=this._scratchWorldPoint.x-i,b=this._scratchWorldPoint.y-s,w=this._scratchWorldPoint.z-o,T=Math.sqrt(y*y+b*b+w*w);if(T>=a)continue;let D=this._resolvePickTarget(u,this._scratchWorldPoint);D&&(a=T,c=D,l=u,d=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(d?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let i=t.direction,s=e.elements,o=s[0]*i.x+s[4]*i.y+s[8]*i.z,n=s[1]*i.x+s[5]*i.y+s[9]*i.z,a=s[2]*i.x+s[6]*i.y+s[10]*i.z,c=Math.sqrt(o*o+n*n+a*a)||1,l=1/c;return r.direction.x=o*l,r.direction.y=n*l,r.direction.z=a*l,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,i=t.isInteractive()?t:null,s=t.parent;for(;s;){if(!s._interactiveChildren||s._eventMode==="none"||r&&s._hitVolumeInput!==null&&!this._clipContains(s,e))return null;i===null&&s.isInteractive()&&(i=s),s=s.parent}return i}_passesClipPrefilter(t,e,r){let i=t.parent;for(;i;){let s=i._hitVolumeInput!==null?i._hitVolumeResolved:null;if(s!==null){if(i._clipRayStamp!==r){i._clipRayStamp=r;let o=e.applyMatrix4(i._getInverseWorldTransform(),this._scratchClipRay);s instanceof Ce?i._clipRayHit=o.intersectBoxT(s)!==-1:s instanceof Se?i._clipRayHit=o.intersectSphereT(s)!==-1:s instanceof de?i._clipRayHit=o.intersectBoxT(s.bounds3D)!==-1:i._clipRayHit=!0}if(!i._clipRayHit)return!1}i=i.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let i=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof Ce||r instanceof Se?r.containsPoint(i):r instanceof de?r.bounds3D.containsPoint(i):r.containsPoint===void 0||r.containsPoint(i)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),i=!1;if(r){r.lastEventTime=e.timeStamp;let s=r.overPath?ji(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,s,null),s){let o=e.pointerType==="mouse"||e.pointerType==="pen";i=this._emit3DChain(e,"pointerout",s),o&&this._emit3DChain(e,"mouseout",s),this._emitEnterLeaveWalk(e,s,null,!1,o)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,i&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let i=this._getPointerRecord(e.pointerId,e.timeStamp),s=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let o=this._emit3DChain(e,"pointerover",r);s&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,s),i.overPath&&this._releasePath(i.overPath),i.overPath=this._capturePath(r),o&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,i=this._getPointerRecord(e.pointerId,e.timeStamp),s=e.button??0,o=i.pressPathByButton[s];o?this._releasePath(o):i.heldPressCount++,i.pressPathByButton[s]=r?this._capturePath(r):this._acquirePath(),i.clickToken=Vt,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let i=this._pointerRecords.get(e.pointerId);if(!i&&r&&(i=this._getPointerRecord(e.pointerId,e.timeStamp)),i){i.lastEventTime=e.timeStamp;let s=i.overPath?ji(i.overPath):null;if(s!==r){let o=e.pointerType==="mouse"||e.pointerType==="pen";s&&(this._writeFields(e,s,r),this._emit3DChain(e,"pointerout",s),o&&this._emit3DChain(e,"mouseout",s),this._isInChain(s,r)||this._emitEnterLeaveWalk(e,s,r,!1,o)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),o&&this._emit3DChain(e,"mouseover",r),(!s||!this._isInChain(r,s))&&this._emitEnterLeaveWalk(e,r,s,!0,o)),i.overPath&&this._releasePath(i.overPath),i.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,i=r?this._capturePath(r):null,s=!1;this._writeFields(e,r,r),r&&(s=this._emit3DChain(e,t,r,i)),this._reconcileRelease(e,i,!0),i&&this._releasePath(i),s&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let i=r.clickTarget3D;if(this._writeFields(e,i,this._currentPick3D),!i)return;let s=e.detail;e.detail=r.clickDetail;let o;try{o=this._emit3DChain(e,t,i)}finally{e.detail=s}o&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let i=this._pointerRecords.get(t.pointerId);i&&(i.lastEventTime=t.timeStamp);let s=t.button??0,o=i?i.pressPathByButton[s]:null;if(!i||!o)return;let n=ji(o);i.pressPathByButton[s]=null,i.heldPressCount--,this._releasePath(o);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(i.clickTarget3D=a,i.clickDetail=a?this._countClick(t.pointerId,s,a):0,i.clickToken=t.nativeEvent):i.heldPressCount===0&&this._freePointerRecord(t.pointerId,i)}_emitUpOutsideWalk(t,e,r){let i=t.pointerType,s=null,o="";i==="touch"?(s="touchendoutside",o="ontouchendoutside"):(i==="mouse"||i==="pen")&&(s=t.button===2?"rightupoutside":"mouseupoutside",o=t.button===2?"onrightupoutside":"onmouseupoutside");let n=ct(t),a=t,c=a.type,l=t.target,d=t.currentTarget,h=n.target,u=n.currentTarget,m=t.path,g=t.eventPhase,f=t.propagationStopped,_=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Wi,t.target=e,n.target=e;let y=e;try{for(;y&&(r===null||!r.includes(y));)y.isInteractive()&&(t.currentTarget=y,n.currentTarget=y,a.type="pointerupoutside",Ye(y,"onpointerupoutside")?.call(y,t),Ge(y,"pointerupoutside",t),s&&(a.type=s,Ye(y,o)?.call(y,t),Ge(y,s,t))),y=y.parent}finally{a.type=c,t.target=l,t.currentTarget=d,n.target=h,n.currentTarget=u,t.path=m,t.eventPhase=g,t.propagationStopped=f,t.propagationImmediatelyStopped=_}return y}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let i=performance.now(),s=this._clickHistories.get(t);s||(this._sweepClickHistories(i),s=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,s)),s.lastClickTime=i;let o=s.byButton[e];return o||(o=s.byButton[e]={clickCount:0,target:null,timeStamp:0}),o.target===r&&i-o.timeStamp<Ga?o.clickCount++:o.clickCount=1,o.target=r,o.timeStamp=i,o.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=Ga){let i=r.byButton;for(let s=0;s<i.length;s++){let o=i[s];o&&(o.clickCount=0,o.target=null,o.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:Vt},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=ch&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let i=0;i<r.length;i++){let s=r[i];s&&(this._releasePath(s),r[i]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=Vt,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let i=ct(t);r!==null&&Oa(this._lastHit,i.hit),i.hasHit=r!==null,i.target=e,i.token=t.nativeEvent}_emit3DChain(t,e,r,i){let s=ct(t),o=t,n=o.type,a=t.target,c=t.currentTarget,l=s.currentTarget,d=t.path,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,o.type=e,t.target=r;let{onKey:g,captureKey:f}=Ka[e],_=i==null,y=i??this._capturePath(r);t.path=y;let b=!1;try{t.eventPhase=hh;for(let w=0,T=y.length-1;w<T;w++){let D=y[w];if(D.isInteractive()&&(t.currentTarget=D,s.currentTarget=D,Ye(D,g)?.call(D,t),Ge(D,f,t),t.propagationStopped||t.propagationImmediatelyStopped)){b=!0;break}}if(!b&&r.isInteractive()&&(t.eventPhase=Ha,t.currentTarget=r,s.currentTarget=r,Ye(r,g)?.call(r,t),Ge(r,f,t),Ge(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(b=!0)),!b){t.eventPhase=Wi;for(let w=y.length-2;w>=0;w--){let T=y[w];if(T.isInteractive()&&(t.currentTarget=T,s.currentTarget=T,Ye(T,g)?.call(T,t),Ge(T,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){b=!0;break}}}}finally{_&&this._releasePath(y),o.type=n,t.target=a,t.currentTarget=c,s.currentTarget=l,t.path=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}return b}_emitEnterLeaveWalk(t,e,r,i,s){let o=i?"pointerenter":"pointerleave",n=i?"pointerentercapture":"pointerleavecapture",a=i?"onpointerenter":"onpointerleave",c=i?"mouseenter":"mouseleave",l=i?"mouseentercapture":"mouseleavecapture",d=i?"onmouseenter":"onmouseleave",h=ct(t),u=t,m=u.type,g=t.target,f=t.currentTarget,_=t.path,y=t.eventPhase,b=t.propagationStopped,w=t.propagationImmediatelyStopped,T=h.target,D=h.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Ha;let C=e;try{for(;C&&(i?C!==r:!this._isInChain(C,r));)C.isInteractive()&&(h.target=C,h.currentTarget=C,t.target=C,t.currentTarget=C,u.type=o,Ye(C,a)?.call(C,t),Ge(C,n,t),Ge(C,o,t),s&&(u.type=c,Ye(C,d)?.call(C,t),Ge(C,l,t),Ge(C,c,t))),C=C.parent}finally{h.target=T,h.currentTarget=D,u.type=m,t.target=g,t.currentTarget=f,t.path=_,t.eventPhase=y,t.propagationStopped=b,t.propagationImmediatelyStopped=w}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let i=ct(t),s=t.pointerType,o=null,n="";s==="touch"?(o="globaltouchmove",n="onglobaltouchmove"):(s==="mouse"||s==="pen")&&(o="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,l=t.currentTarget,d=i.currentTarget,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Wi;try{for(let g=0;g<e.length;g++){let f=e[g],_=f._events;_.globalpointermove===void 0&&!f.onglobalpointermove&&(o===null||_[o]===void 0&&!Ye(f,n))||f.isInteractive()&&f._worldVisible!==0&&this._resolvePickTarget(f)&&(t.currentTarget=f,i.currentTarget=f,a.type="globalpointermove",Ye(f,"onglobalpointermove")?.call(f,t),Ge(f,"globalpointermove",t),o&&(a.type=o,Ye(f,n)?.call(f,t),Ge(f,o,t)))}}finally{a.type=c,t.currentTarget=l,i.currentTarget=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}}};function Qt(t){let e=!1,r=t.parent;for(;r;){let i=r._eventMode;if(i==="none"||!r._interactiveChildren)return 0;(i==="static"||i==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function Xi(t,e,r){let i=t.children;for(let s=0;s<i.length;s++){let o=i[s],n=o._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&o._hasPickVolume())&&e._addInteractive(o),o._interactiveChildren&&Xi(o,e,r||a)}}function Yi(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i];s._pickIndex!==-1&&e._removeInteractive(s),s._eventMode!=="none"&&s._interactiveChildren&&Yi(s,e)}}function ja(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i],o=s._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&s._hasPickVolume()&&e._addInteractive(s),s._interactiveChildren&&ja(s,e)))}}function $a(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i],o=s._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&s._pickIndex!==-1&&e._removeInteractive(s),s._interactiveChildren&&$a(s,e)))}}var Xa={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,i=e==="dynamic",s=-1,o=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(s=Qt(this),s!==0&&(o=this._isPickCandidate()||s===2));let n=this._pickIndex!==-1;o!==n?o?r._addInteractive(this):r._removeInteractive(this,i):n&&i!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",l=e==="none"||!this._interactiveChildren,d=t==="none"||!this._interactiveChildren;a===c&&l===d||l&&d||this.children.length===0||(s===-1&&(s=Qt(this)),s!==0&&(d?Yi(this,r):l?Xi(this,r,c||s===2):s!==2&&(c?ja(this,r):$a(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=Qt(this);if(r===0)return;let i=this._view3d.events;t?Xi(this,i,this.isInteractive()||r===2):Yi(this,i)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=Lr(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&Qt(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new he,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var Ya={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function Qi(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var hr=class ti extends de{static defaultOptions={...de.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return ti._spriteQuad??=(()=>{let e=new ti({flipV:!0});return e.destroy=Cr,e})()}constructor(e={}){let r={...ti.defaultOptions,...e},{width:i,height:s,flipV:o}=r,n=Qi(r.widthSegments,1),a=Qi(r.heightSegments,1),c=(n+1)*(a+1),l=n*a*2,d=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),m=c>65536?new Uint32Array(l*3):new Uint16Array(l*3),g=i*.5,f=s*.5,_=1/n,y=1/a,b=0,w=0,T=0;for(let E=0;E<=a;++E){let A=E*y;for(let x=0;x<=n;++x){let I=x*_;d[b++]=I*i-g,d[b++]=A*s-f,d[b++]=0,h[w++]=0,h[w++]=0,h[w++]=1,u[T++]=I,u[T++]=o?1-A:A}}let D=n+1,C=0;for(let E=0;E<a;++E){let A=(E+0)*D,x=(E+1)*D;for(let I=0;I<n;++I){let k=A+I,F=x+I;m[C++]=k,m[C++]=k+1,m[C++]=F,m[C++]=F,m[C++]=k+1,m[C++]=F+1}}super({...r,positions:d,normals:h,uvs:u,indices:m})}};var Qa={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},Za={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},Ja={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},ec={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},tc={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},rc={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var oc={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},ic=new WeakMap,dh=0;function uh(t,e){let r=ic.get(t);if(r)return r;let i=Object.create(null);if(e)for(let s in e.uniformStructures)i[s]=e.uniformStructures[s].type;return r={name:`effectFragment:${dh++}`,bindings:{fx:i},gpu:{header:t.gpu},gl:{header:t.gl}},ic.set(t,r),r}function mh(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=ne.WHITE.source,r.uTextureSampler=new vi({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=ne.WHITE.source,r.uTexture2Sampler=new vi({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=Rr);let i=new qt(r);return{group:i,color:e.color?{group:i,slot:"uTexture"}:null,color2:e.color2?{group:i,slot:"uTexture2"}:null,depth:e.depth?{group:i,slot:"uFxDepthTexture"}:null}}var sc=[0,0,1,1],lt=class extends Ue{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:J.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new Pr;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=mh(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new ft({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(sc),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(sc),type:"vec4<f32>"}}),this._fxhBindGroup=new qt({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Et(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(ro(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=Et(e).projection.elements,i=this._fxhUniforms.uniforms.uFxClip;i[0]=e.near,i[1]=e.far,i[2]=r[0],i[3]=this._isWebGL?r[5]:-r[5];let s=this._fxhUniforms.uniforms.uFxTexel;s[0]=1/t.activeViewport.width,s[1]=1/t.activeViewport.height;let o=t.renderer.renderTarget.isFrontFaceInverted();s[2]=(this._isWebGL?0:1)^(o!==t.defaultFrontFaceInverted?1:0),s[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[Qa];this._reads.color&&t.push(Za),this._reads.color2&&t.push(Ja),this._reads.depth&&t.push(this._isWebGL?tc:ec),t.push(uh(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,rc)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var nc=class extends lt{constructor(t){super({renderer:t.renderer,label:"output",fragment:oc,reads:{color:t.source},writes:t.writes??null,extraBits:bo(t.toneMapping)})}};var ac=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var cc=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,dr=class extends ac{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,i){t.uniforms[e][r]=i,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let i=cc.test(r.gpu)||cc.test(r.gl);t.addPass(new lt({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:i?t.sceneDepth:void 0},writes:e.output}))}};var ur=class extends ie{batch;constructor(t){let{size:e,parent:r,cull:i,instanceData:s,...o}=fe(t);super({label:"BatchedMesh3D",...o}),this.batch=new Zr({size:e,renderData:this,instanceData:s}),this.batch.cull=i??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,i,s,o){this.batch.setInstanceDataAt(t,e,r,i,s,o)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let i=e[r].geometry;i&&(t.has(i)||(t.add(i),i.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=xt(t,"geometry"),r=xt(t,"material");if(e||r){let i=new Set,s=new Set;for(let o of this.batch.items)e&&o.geometry&&!i.has(o.geometry)&&(i.add(o.geometry),o.geometry.destroy(!0)),r&&o.material&&!s.has(o.material)&&(s.add(o.material),o.material.destroy(t))}this.batch.destroy()}};var ri=class Dt extends ie{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new he;view=new he;viewProjection=new he;frustum=new mo;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new Ht(0,0,1,1);jitter=new br;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:i,zoom:s,near:o,far:n,orthographicSize:a,clippingPlane:c,renderTexture:l,...d}={...Dt.defaultOptions,...fe(e)};super({label:"Camera3D",...d}),this.mode=r,this.fov=i,this.zoom=s,this.near=o,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=l??null}usePerspective(e=Dt.defaultOptions.fov,r=Dt.defaultOptions.near,i=Dt.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=i}useOrthographic(e=Dt.defaultOptions.orthographicSize,r=Dt.defaultOptions.near,i=Dt.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=i}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let i=this.orthographicSize/this.zoom;r.makeOrthographic(-i,i,i/e,-i/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*vr/2)/this.zoom}};var ht=class extends ie{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:i,shadow:s,...o}=t;super(o),this._color=new Ke(e),this.intensity=r??1,this.castShadow=i??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},s&&(s.bounds!==void 0&&(this.shadow.bounds=s.bounds),s.cascades!==void 0&&(this.shadow.cascades=s.cascades),s.update!==void 0&&(this.shadow.update=s.update),s.maxDistance!==void 0&&(this.shadow.maxDistance=s.maxDistance),s.lambda!==void 0&&(this.shadow.lambda=s.lambda),s.bias!==void 0&&(this.shadow.bias=s.bias),s.normalBias!==void 0&&(this.shadow.normalBias=s.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(fo(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var St=class lc extends ht{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...lc.defaultOptions,...fe(e)})}};var hc=class dc extends ht{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:i,...s}={...dc.defaultOptions,...fe(e)};super({label:"PointLight",...s}),this.range=r,this.radius=i,this.castShadow&&le("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var uc=class mc extends ht{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:i,coneAngle:s,penumbra:o,...n}={...mc.defaultOptions,...fe(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=i,this.coneAngle=s,this.penumbra=o}};var Zi=new he,fc=0,pc=class gc{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++fc;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...gc.defaultOptions,...fe(e)};let{parent:r,joints:i,inverseBindMatrices:s,labels:o,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=i.length,this.parent=r,this.joints=i,this.inverseBindMatrices=s,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(o){this._labelToIndex=Object.create(null);for(let a=0;a<o.length;a++)this._labelToIndex[o[a]]=a}n&&(Zi.fromArray(n).getInverse(Zi,!0),this._bindShapeInverse=new Float32Array(Zi.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,i,s,o,n,a,c,l=1,d=1,h=1){let u=e*3;this.localPosition[u+0]=r,this.localPosition[u+1]=i,this.localPosition[u+2]=s;let m=e*4;this.localRotation[m+0]=o,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let g=e*3;this.localScale[g+0]=l,this.localScale[g+1]=d,this.localScale[g+2]=h,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?he.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&he.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];he.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++fc,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:i,src:s}=e[r];s._localTransformDirty&&(s.updateLocalTransform(),s._localTransformDirty=!1);let o=s.localTransform.elements,n=s.quaternion,a=s.scale,c=i*3,l=i*4,d=this.localPosition,h=this.localRotation,u=this.localScale;(d[c]!==o[12]||d[c+1]!==o[13]||d[c+2]!==o[14]||h[l]!==Math.fround(n.x)||h[l+1]!==Math.fround(n.y)||h[l+2]!==Math.fround(n.z)||h[l+3]!==Math.fround(n.w)||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z))&&(d[c]=o[12],d[c+1]=o[13],d[c+2]=o[14],h[l]=n.x,h[l+1]=n.y,h[l+2]=n.z,h[l+3]=n.w,u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let i=e*3,s=e*4,o=e*3,n=e*16,a=this.localPosition[i+0],c=this.localPosition[i+1],l=this.localPosition[i+2],d=this.localRotation[s+0],h=this.localRotation[s+1],u=this.localRotation[s+2],m=this.localRotation[s+3],g=this.localScale[o+0],f=this.localScale[o+1],_=this.localScale[o+2],y=d+d,b=h+h,w=u+u,T=d*y,D=d*b,C=d*w,E=h*b,A=h*w,x=u*w,I=m*y,k=m*b,F=m*w;r[n+0]=(1-(E+x))*g,r[n+1]=(D+F)*g,r[n+2]=(C-k)*g,r[n+3]=0,r[n+4]=(D-F)*f,r[n+5]=(1-(T+x))*f,r[n+6]=(A+I)*f,r[n+7]=0,r[n+8]=(C+k)*_,r[n+9]=(A-I)*_,r[n+10]=(1-(T+E))*_,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=l,r[n+15]=1}};var fh=new he,_c=new re,xc=new _t,yc=new re;function bc(t,e){if(t instanceof be)e.add(t.material);else if(t instanceof ur){let i=t.batch.items;for(let s=0;s<i.length;s++)i[s].material&&e.add(i[s].material)}let r=t.children;for(let i=0;i<r.length;i++){let s=r[i];s instanceof es||bc(s,e)}}function vc(t,e){if(typeof e=="function"){let i=new Map;return t.map(s=>{let o=i.get(s);return o||i.set(s,o=e(s)),o})}if(Array.isArray(e))return t.map((i,s)=>e[s]??i);let r=e;return t.map(i=>i.label!==void 0&&r[i.label]||i)}var es=class Ji extends ie{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof Hr&&(e={source:e});let{source:r,scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,hitVolume:c,width:l,height:d,depth:h,parent:u,materials:m,...g}={...Ji.defaultOptions,...fe(e)};super({label:"Model3D",...g}),this.source=r,m&&(this._materials=vc(r.materials,m));let f=r._descriptor,_=this.skeletons,y={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:s,receiveShadow:o},{nodeMap:b,detachedSkinnedNodes:w}=y;if(f.skins&&f.skins.forEach(T=>{let D=new pc({parent:T.skeletonParent,joints:T.skeletonJoints,inverseBindMatrices:T.inverseBindMatrices,labels:T.skeletonLabels,bindShapeMatrix:T.bindShapeMatrix});if(_.push(D),!!T.skeletonNodes)for(let C=0;C<T.skeletonNodes.length;C++){let E=T.skeletonNodes[C],A=f.nodes?.[E];if(A){let x=A.position,I=A.rotation,k=A.scale;D.setLocalTRS(C,x?.[0]??0,x?.[1]??0,x?.[2]??0,I?.[0]??0,I?.[1]??0,I?.[2]??0,I?.[3]??1,k?.[0]??1,k?.[1]??1,k?.[2]??1)}b[E]={skeleton:D,boneIndex:C}}}),f.scenes&&f.scenes.length>0){let T=f.scenes[f.defaultScene??0];i&&(T=r.scene[i]||T),T.children&&T.children.forEach(D=>{let C=this._createNode(D,y);C.length&&this.addChild(...C)})}else if(f.nodes&&f.nodes.length>0){let T=this._createNode(0,y);T.length&&this.addChild(...T)}for(let[T,D]of w){let C=b[D];(C instanceof ie?C:this).addChild(b[T])}if(f.skins)for(let T=0;T<f.skins.length;T++){let D=_[T],C=f.skins[T].skeletonNodes;if(C)for(let E=0;E<C.length;E++){let A=C[E];if(w.has(A))continue;let x=b[A];x instanceof ie&&D.bindContainerBone(E,x)}}Object.keys(r.animations).length&&(this.player=new No({target:this,animations:r.animations,nodeMap:b,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),l!==void 0&&(this.width=l),d!==void 0&&(this.height=d),h!==void 0&&(this.depth=h),u?.addChild(this)}_createMesh(e,r){let i=this.source.geometries[e.geometry];if(!i)return new ie;let s=e.materials||[],o=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=i[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(d,h)=>{let u=s[h],m=new be({geometry:d,material:this.materials[u],skeleton:o,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:u}),m};if(i.length===1)return c(i[0],0);let l=new ie;return i.forEach((d,h)=>l.addChild(c(d,h))),a&&(l.weights=a),l}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new ie;let{type:i,color:s,intensity:o,range:n,coneAngle:a,penumbra:c}=r;return i===0?new St({color:s,intensity:o}):i===1?new hc({color:s,intensity:o,range:n}):i===2?new uc({color:s,intensity:o,range:n,coneAngle:a,penumbra:c}):new ie}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new ie;let{mode:i,fov:s,near:o,far:n,orthographicSize:a}=r,c=new ri({mode:i===1?"orthographic":"perspective",fov:s,near:o,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let i=this.source._descriptor,s=i.nodes?.[e];if(!s)return[];let o=s.children?.flatMap(l=>this._createNode(l,r))??[];if(s.isJoint)return o;let n;s.geometry!==void 0?n=this._createMesh(s,r):s.light!==void 0?n=this._createLight(s):s.camera!==void 0?n=this._createCamera(s):n=new ie;let a=s.skin!==void 0?i.skins?.[s.skin]:void 0,c=a!==void 0&&s.geometry!==void 0;return c?a.bindShapeMatrix&&(fh.fromArray(a.bindShapeMatrix).decompose(_c,xc,yc),n.position.copyFrom(_c),n.quaternion.copyFrom(xc),n.scale.copyFrom(yc)):(s.position&&n.position.fromArray(s.position),s.scale&&n.scale.fromArray(s.scale),s.rotation&&n.quaternion.fromArray(s.rotation)),s.label&&(n.label=s.label),s.visible===!1&&(n.visible=!1),o.length&&n.addChild(...o),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&vc(this.source.materials,e);let r=this.materials;for(let{mesh:i,index:s}of this._builtMeshes){let o=i.parent;for(;o&&o!==this;)o=o.parent;o&&(i.material=r[s])}}static from(e,r){return new Ji({...r,source:e})}unload(){super.unload();let e=new Set;bc(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function wc(t,e){let r=e.passes?.filter(x=>x.enabled)??[],i=r.filter(x=>x.stage==="beforeOpaque"),s=r.filter(x=>x.stage==="afterOpaque"),o=r.filter(x=>x.stage==="afterTransparent"),n=r.filter(x=>x.stage==="beforeToneMapping"),a=r.filter(x=>x.stage==="afterToneMapping");ph(t,n,a);let c=n.length>0,l=e.toneMapping,d=c&&l!=="custom"?l:void 0,h=Gs(e.passes??[],e.sceneOutputs),u=n.length+a.length,m=(e.composite??!1)||u>0||h.length>0,g=d||m&&u===0?["outputPass"]:[],f=[...n,...g,...a],_=f[0],y=_ instanceof dr&&_.inputMips,b=t.view.antialias&&h.every(x=>Aa(t,x.format)),w=new ha({globalTextureBindings:e.globalTextureBindings,defaultColor:x=>x.defaultTarget.colorTexture,defaultDepth:x=>x.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:b,autoGenerateMipmaps:y,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:b,label:"sceneDepth"}:void 0,sceneOutputs:h}),T=w.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),D=w.createDepth({label:"opaqueDepthCopy"}),C={renderer:t,opaqueColor:T,opaqueDepth:D},E=gh(w,t);for(let x of i)x.build(w,C);w.addPass(new wa({renderer:t,attachedOutputs:h})),w.addPass(new xa({renderer:t,attachedOutputs:h})),w.addPass(new Ta({renderer:t,attachedOutputs:h}));for(let x of s)x.build(w,C);w.addPass(new va({renderer:t,opaqueDepthHandle:D})),w.addPass(new ba({renderer:t,opaqueColorHandle:T})),w.addPass(new Ca({renderer:t,opaqueColorHandle:T,attachedOutputs:h})),w.addPass(new ya({renderer:t,opaqueColorHandle:T,opaqueDepthHandle:D})),w.addPass(new Da({renderer:t,attachedOutputs:h}));for(let x of o)x.build(w,C);let A=w.sceneColor;for(let x=0;x<f.length;x++){let I=f[x],k=f[x+1],F=k===void 0?null:w.createColor({autoGenerateMipmaps:k!=="outputPass"&&k.inputMips,format:d&&x>=n.length?"rgba8unorm":void 0,label:"effectChain"});I==="outputPass"?w.addPass(new nc({renderer:t,source:A,toneMapping:d,writes:F})):I.build(w,{...C,input:A,output:F}),F&&(A=F)}return w.compile(),{graph:w,handles:{opaqueColor:T,opaqueDepth:D,shadowMap:E}}}function ph(t,e,r){for(let i of[...e,...r])if(!(i instanceof dr))throw new Error(`${i.constructor.name}: the '${i.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&so(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function gh(t,e){let r,i=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:i}),t.addPass(r),i}var _h=new Ce,xh=new Se;function ts(t,e,r){let{center:i,radius:s}=xh.setFromBox(e.getLocalBounds(_h)),o=s>0?s:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),l=o/Math.sin(Math.min(c,a));t.near=l/100,t.far=l*100,t.position.set(i.x,i.y,i.z+l)}var Tc=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var yh={linear:ka,exponential:Ba,exp2:Pa},vh=-1,Cc=new wr,Zt=new br,Jt=new he,dt=new he,Qe=new re,bh=new Ot,mr=class rs extends Is{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new Ts({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=Fr.none;_fog=null;_fogBit=null;_environment=null;_envBit=qi;_meshSlots=new Tc;meshes=new Wt("_allMeshIndex");_skinnedMeshes=new Wt("_skinnedMeshIndex");_morphedMeshes=new Wt("_morphedMeshIndex");_sceneBatch=new Zr({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new oa;_shadowDataList=new Ra;_hasShadows=!1;_bonePit=new ea;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:i,width:s,height:o,anchor:n,shadowQuality:a,shadowFilter:c,environment:l,background:d,toneMapping:h,exposure:u,fog:m,cull:g,composite:f,resolution:_,graph:y,passes:b,parent:w,autoResize:T,...D}={...rs.defaultOptions,...fe(e)};this.events=new Wa(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=l??null,this.background=d??null,this._toneMapping=h,this.exposure=u,this._composite=f??!1,this.resolution=_??"inherit",this._buildGraph=y,b&&(this._passes=b.slice()),m&&(this.fog=m),this.anchor=n,this._width=s,this._height=o,this.autoResize=T,this.root=r??new ie,this._attach(this.root),this._sceneBatch.cull=g??"gpu",this.camera=i??new ri,Object.assign(this,D),w?.addChild(this)}static from(e,r={}){let{scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c,light:l,...d}=r,h=new es({source:e,scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c}),u=d.camera??h.cameras[0],m=new rs({...d,root:h,camera:u});return u||(m.autoResize?m._frameOnResize=!0:ts(m.camera,h,m.width/m.height)),l!==!1&&!m.lights.length&&m.camera.addChild(new St),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,ts(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,i=!1){let s=this._camera;if(s.getGlobalTransform(dt,i),dt.getInverse(dt),Qe.copyFrom(e).applyAffineMatrix4(dt),s.mode==="perspective"&&Qe.z>=0)return null;let o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=s.viewport,h=l*o,u=d*n;return!(h>0)||!(u>0)?(it("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(s.computeProjection(h/u,Jt),Qe.applyMatrix4(Jt),Zt.x=(a-this._anchor.x)*o+(Qe.x*.5+.5)*h,Zt.y=(c-this._anchor.y)*n+(.5-Qe.y*.5)*u,this.getGlobalTransform(Cc,i).apply(Zt,r))}screenToRay(e,r=new Ot,i=!1){let s=this._camera,o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=s.viewport,h=l*o,u=d*n;if(!(h>0)||!(u>0))return it("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(Cc,i).applyInverse(e,Zt);let m=(Zt.x-(a-this._anchor.x)*o)/h*2-1,g=1-(Zt.y-(c-this._anchor.y)*n)/u*2;return s.computeProjection(h/u,Jt),Jt.getInverse(Jt),Qe.set(m,g,vh).applyMatrix4(Jt),s.getGlobalTransform(dt,i),s.mode==="perspective"?(dt.extractPosition(r.origin),Qe.applyAffineMatrix4(dt),r.direction.copyFrom(Qe).subtract(r.origin).normalize()):(Qe.z=0,Qe.applyAffineMatrix4(dt,r.origin),r.direction.set(0,0,-1).transformDirection(dt)),r}screenToWorld(e,r,i,s=!1){let o=this.screenToRay(e,bh,s);return typeof r=="number"?o.at(r,i):o.intersectPlane(r,i)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=Fr[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?yh[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?qi:e instanceof rt?Sa:Ia;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof rt||typeof e=="object"&&"skyColor"in e?e:Ke.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let i=0;i<e.length;i++){let s=e[i];if(!(!s._worldVisible||s.type==="ambient")){if(r>=32)return;if(r++,!!s.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let i=this._meshBatches[r],s=i.items;for(let o=0;o<s.length;o++)s[o]._batchDirty=!0;if(i._dirtyIndices){for(let o=0;o<s.length;o++)i._dirtyIndices[o]=o;i._dirtyCount=s.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,i=this._height,{x:s,y:o}=this._anchor;e.minX=-s*r,e.maxX=e.minX+r,e.minY=-o*i,e.maxY=e.minY+i}_attach(e,r=Qt(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let i=e._eventMode,s=i==="none"||!e._interactiveChildren||r===0?0:i==="static"||i==="dynamic"?2:r,o=e.children;for(let n=0;n<o.length;n++)this._attach(o[n],s);e instanceof ur?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof be?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof ht&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&i!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let i=0;i<r.length;i++)this._detach(r[i]);if(e instanceof ur){let i=this._meshBatches.indexOf(e.batch);i>0&&(this._meshBatches.splice(i,1),this._meshBatchesDirtyId++)}else if(e instanceof be){let i=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(i,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof ht){let i=this.lights.indexOf(e);i>-1&&this.lights.splice(i,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,i){let s=this.resolution==="inherit"?i:this.resolution,o=this._composite||s!==i;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:o,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):wc(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:Fr[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===J.NONE)continue;let l=this.passByBit[c.bit];if(c.camera){if(l)continue}else if(l&&!l.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===J.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?i:s}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof be&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),xt(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let i=this._morphedMeshes.items;for(let s=0;s<i.length;s++){let o=i[s]._morph;o._store?.freeSlot(o)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function Dc(){ir.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),ir.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),ir.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),ir.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}At.add(Rn,Mn,qo,On);At.mixin(ie,Xa);At.mixin(mr,Ya);var wh=[{extension:{type:qe.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-XKDMQGZ6.js")},{extension:{type:qe.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-PY35VL2N.js")}];Dc();At.add(...wh);var Th={gpu:`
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
`},Ch={gpu:`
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
`},Dh={gpu:`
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
`},Sh={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},is=class Sc extends dr{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new ft({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new ft({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new ft({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:i,radius:s,levels:o,resolution:n,...a}={...Sc.defaultOptions,...fe(e)};super(a),this.levels=Math.max(1,Math.round(o)),this.resolution=n,this.threshold=r,this.intensity=i,this.radius=s}build(e,r){let i=e.sceneIsLinear?oo(r.renderer):void 0,s=[];for(let o=0;o<this.levels;o++)s.push(e.createColor({resolution:this.resolution/2**o,format:i,label:`bloomLevel${o}`}));e.addPass(new lt({renderer:r.renderer,label:"bloom:bright",fragment:Th,uniforms:this._brightUniforms,reads:{color:r.input},writes:s[0]}));for(let o=1;o<this.levels;o++)e.addPass(new lt({renderer:r.renderer,label:`bloom:down${o}`,fragment:Ch,reads:{color:s[o-1]},writes:s[o]}));for(let o=this.levels-2;o>=0;o--)e.addPass(new lt({renderer:r.renderer,label:`bloom:up${o}`,fragment:Dh,uniforms:this._upUniforms,reads:{color:s[o+1]},writes:s[o],blendMode:"normal"}));e.addPass(new lt({renderer:r.renderer,label:"bloom:combine",fragment:Sh,uniforms:this._combineUniforms,reads:{color:r.input,color2:s[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};function Ih(t=64){let e=document.createElement("canvas");e.width=e.height=t;let r=e.getContext("2d"),i=t/2,s=r.createRadialGradient(i,i,0,i,i,i);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=s,r.fillRect(0,0,t,t),ne.from(e)}var Ic={dust:{tint:[10129280,8221800,11773846],alpha:.42,size:[16,46],life:[1.4,2.6],speed:[.12,.45],up:[.08,.3],drag:1.6,rise:.05,blend:"normal"},spark:{tint:[16769712,16761466,16774104],alpha:.95,size:[3,9],life:[.45,1],speed:[.4,1.3],up:[-.2,.5],drag:2.4,rise:-.3,blend:"add"}},ii=class{constructor(e,r=1,i=160){this.layer=new Ds,e.addChild(this.layer),this.tex=Ih(),this.list=[],this.max=i,this.seed=1234567}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}burst(e,r,i,s=.5){let o=Ic[e],n=()=>this.rnd(),a=([c,l])=>c+(l-c)*n();for(let c=0;c<i&&this.list.length<this.max;c++){let l=new Bs(this.tex);l.anchor.set(.5),l.tint=o.tint[Math.floor(n()*o.tint.length)],l.blendMode=o.blend,this.layer.addChild(l);let d=n()*Math.PI*2,h=a(o.speed)*(.6+s*.6);this.list.push({s:l,K:o,p:[r[0]+(n()-.5)*.12,r[1]+(n()-.2)*.05,r[2]+(n()-.5)*.1],v:[Math.cos(d)*h,a(o.up)*(.5+s),Math.sin(d)*h*.5],t:0,life:a(o.life),size:a(o.size)*(.7+s*.4)})}}update(e,r){this.list=this.list.filter(i=>{if(i.t+=e,i.t>i.life)return i.s.destroy(),!1;let s=Math.exp(-i.K.drag*e);i.v[0]*=s,i.v[2]*=s,i.v[1]=i.v[1]*s+i.K.rise*e;for(let l=0;l<3;l++)i.p[l]+=i.v[l]*e;let[o,n]=r(i.p),a=i.t/i.life;i.s.position.set(o,n);let c=i.K===Ic.dust?1+a*1.4:1-a*.5;return i.s.width=i.s.height=i.size*c,i.s.alpha=i.K.alpha*Math.min(1,i.t/.12)*(1-a)*(1-a*.3),!0})}};var Ph=`{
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
}`,Bh=`{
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
}`,er={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:Ph}},gpu:{fragment:{lobePostLighting:Bh}}},kh={material:`{
    vec3 P = vec3(dot(material.clipR0.xyz, vPosition), dot(material.clipR1.xyz, vPosition), dot(material.clipR2.xyz, vPosition));
    vec3 C = material.clipCam.xyz;
    vec2 X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    vec2 fw = max(fwidth(X), vec2(1e-6));
    if (P.z < -.002) {
      float e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
      if (e < -1.) discard;
      bool inArt = X.x > material.clipArt.x && X.x < material.clipArt.z && X.y < material.clipArt.y && X.y > material.clipArt.w;
      if (material.clipFade.y > .5 && material.clipFade.y < 1.5 && !inArt) discard;
      if (material.clipFade.y > 1.5 && inArt) discard;
    }
    if (material.clipFade.z > .5 && P.z > -.002) discard;
  }`,end:`{
    vec3 P = vec3(dot(material.clipR0.xyz, vPosition), dot(material.clipR1.xyz, vPosition), dot(material.clipR2.xyz, vPosition));
    vec3 C = material.clipCam.xyz;
    vec2 X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    vec2 fw = max(fwidth(X), vec2(1e-6));
    float e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
    if (P.z < -.002) alpha *= clamp(e * .5 + .5, 0., 1.);
    if (material.clipShade.w > .5) finalColor *= mix(1., material.clipShade.x, smoothstep(material.clipShade.y, material.clipShade.z, -P.z));
  }`},Mh={material:`{
    let P = vec3<f32>(dot(material.clipR0.xyz, input.vPosition), dot(material.clipR1.xyz, input.vPosition), dot(material.clipR2.xyz, input.vPosition));
    let C = material.clipCam.xyz;
    let X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    let fw = max(fwidth(X), vec2<f32>(1e-6));
    let e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
    let inArt = X.x > material.clipArt.x && X.x < material.clipArt.z && X.y < material.clipArt.y && X.y > material.clipArt.w;
    if (P.z < -.002 && e < -1.) { discard; }
    if (P.z < -.002 && material.clipFade.y > .5 && material.clipFade.y < 1.5 && !inArt) { discard; }
    if (P.z < -.002 && material.clipFade.y > 1.5 && inArt) { discard; }
    if (material.clipFade.z > .5 && P.z > -.002) { discard; }
  }`,end:`{
    let P = vec3<f32>(dot(material.clipR0.xyz, input.vPosition), dot(material.clipR1.xyz, input.vPosition), dot(material.clipR2.xyz, input.vPosition));
    let C = material.clipCam.xyz;
    let X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    let fw = max(fwidth(X), vec2<f32>(1e-6));
    let e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
    if (P.z < -.002) { alpha *= clamp(e * .5 + .5, 0., 1.); }
    if (material.clipShade.w > .5) { finalColor *= mix(1., material.clipShade.x, smoothstep(material.clipShade.y, material.clipShade.z, -P.z)); }
  }`},ut={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>",clipArt:"vec4<f32>",clipFade:"vec4<f32>",clipShade:"vec4<f32>"}},gl:{fragment:kh},gpu:{fragment:Mh}};var Pc=(t,e)=>Math.max(-e,Math.min(e,t)),Bc=t=>t==="action"?15:50,kc=(t,e)=>e?12:t==="card"?35:t==="action"?15:16,si=class{constructor(){this.phi=0,this.v=0,this.k=0}step(e,r,i,s=1,o=0){let n=i==="action"?0:Pc(r,15*(1-o)),a=n-r;this.k<.001&&(this.phi=a,this.v=0);let c=Math.max(1,Math.ceil(e*120)),l=e/c,d=2*Math.PI*(i==="action"?2.2:1);for(let u=0;u<c;u++)this.v+=(d*d*(a-this.phi)-2*d*this.v)*l,this.phi+=this.v*l;let h=Pc(r+this.phi,i==="action"?15:25);return h!==r+this.phi&&(this.phi=h-r,this.v=0),this.k=s,this.rel=r+this.phi*s,this.phi*s}};var Lc=[],mt=[],Nt={};function Oc(t){Lc=t.bones;let e=t.planes.flatMap(({segments:r,...i})=>r?r.map(s=>({...i,id:`${i.id}:${s.bone}`,src:i.id,bones:[s.bone],poly:s.poly})):[i]);mt=t.summon_overlays?e.flatMap(r=>[r,{id:`${r.id}_u`,src:r.src&&`${r.src}_u`,poly:r.poly,over:r.id,eps:.002,fade:"out",bones:r.bones,rough:r.rough,field:r.field}]):e,Nt=Object.fromEntries(mt.map(r=>[r.id,r]))}function fr(t,e,r,i,s){if(t.over)return fr(Nt[t.over],e,r,i,s)+t.eps;if(t.parent){let u=Math.min(1,Math.hypot(e-t.pivot[0],r-t.pivot[1])/t.reach),m=u*u*(3-2*u);return fr(Nt[t.parent],e,r,i,s)+t.eps+t.lift*m}let o=Rh(t,e,r)+t.relief*(i-(s.mean[t.id]??.5));if(!t.join)return o;let n=t.join,a=Math.min(1,Math.hypot(e-n.at[0],r-n.at[1])/n.reach),c=a*a*(3-2*a),l=n.to||"torso",d=Nt[l],h=d.z+n.off+d.relief*(i-(s.mean[l]??.5));return h+(o-h)*c}var ci=2,Pt=7.3,ni=t=>(Pt-t)/Pt;function Rh(t,e,r){if(!t.root)return t.z;let i=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,s=Math.min(1,i),o=s*s*(3-2*s);return t.rootZ+(t.z-t.rootZ)*o}var It=13,Mc=95,Rc=-.05;function Vc(t){let[e,r]=t.card,[i,s,o,n]=t.art_rect,a=ci/e,c=r*a,[l,d]=t.offset||[0,0];return{s:a,H:c,aw:o,ah:n,ox:l,oy:d,full:!!t.space,x:u=>(i+u-e/2)*a,y:u=>(r/2-s-u)*a,artRect:[(i-e/2)*a,(r/2-s)*a,o*a,n*a],win:t.window?h(t.window):[(i-e/2)*a,(r/2-s)*a,o*a,n*a],bgRect:t.bg_box?h(t.bg_box):[(i-e/2)*a,(r/2-s)*a,o*a,n*a]};function h([u,m,g,f]){return[(u-e/2)*a,(r/2-m)*a,(g-u)*a,(f-m)*a]}}function Ah(t,e,r){let i=t.r,s=e.r,o=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=i[n*3]*s[a]+i[n*3+1]*s[3+a]+i[n*3+2]*s[6+a];for(let n=0;n<3;n++)r.t[n]=i[n*3]*e.t[0]+i[n*3+1]*e.t[1]+i[n*3+2]*e.t[2]+t.t[n];return r}var Ac=.1,Fh=.1,Fc=.35,oi=t=>1-Ac*Math.tanh((1-Math.cos(t))/Ac),Ec=t=>Math.max(-Fc,Math.min(Fc,Math.sin(t)));function Eh(t,e){let r=t.p;t.wx=(r?r.wx:0)+t.rx,t.wy=(r?r.wy:0)+t.ry;let i=oi(t.wy)/(r?oi(r.wy):1),s=oi(t.wx)/(r?oi(r.wx):1),o=Math.cos(t.rz),n=Math.sin(t.rz),a=Ec(t.ry),c=-Ec(t.rx);return e[0]=o*i,e[1]=-n*s,e[2]=o*a-n*c,e[3]=n*i,e[4]=o*s,e[5]=n*a+o*c,e[6]=0,e[7]=0,e[8]=1,-Fh*Math.sin(t.rx)*t.reach}var ss=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),ai=class{constructor(e,r={mean:{}},i=()=>!0){this.bones=Lc.map(([s,o,n,a])=>{let c=mt.find(g=>i(g.id)&&g.bones.includes(s))||mt.find(g=>g.bones.includes(s)),[l,d]=n,[h,u]=a,m=c?fr(c,l,d,r.mean[c.id]??r.mean.torso??.5,r):.05;return{id:s,parent:o,headPx:[l,d],tailPx:[h,u],pivot:[e.x(l)*ni(m),e.y(d)*ni(m),m],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:ss(),local:ss()}}),this.byId=Object.fromEntries(this.bones.map(s=>[s.id,s]));for(let s of this.bones)s.p=s.parent?this.byId[s.parent]:null;for(let s of this.bones){s.reach=0,s.wx=s.wy=0;for(let o of this.bones){let n=o;for(;n&&n!==s;)n=n.p;let a=e.y(o.tailPx[1])-e.y(s.headPx[1]);n&&Math.abs(a)>Math.abs(s.reach)&&(s.reach=a)}}for(let s of["root","body","chest"])this.byId[s]&&(this.byId[s].reach=Math.abs(this.byId[s].reach))}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=ss();for(let r of this.bones){let i=r.local,[s,o,n]=r.pivot,a=Eh(r,i.r);if(r.sc!==1)for(let c=0;c<9;c++)i.r[c]*=r.sc;i.t[0]=s+r.tx-(i.r[0]*s+i.r[1]*o+i.r[2]*n),i.t[1]=o+r.ty+a-(i.r[3]*s+i.r[4]*o+i.r[5]*n),i.t[2]=n+r.tz-(i.r[6]*s+i.r[7]*o+i.r[8]*n),r.p?(Ah(r.p.world,i,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(i.r),r.world.t.set(i.t))}}};function Lh(t,e,r,i){let s=i[0]-r[0],o=i[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*s+(e-r[1])*o)/(s*s+o*o||1)));return Math.hypot(t-r[0]-n*s,e-r[1]-n*o)}var ns={bulge:.12,radius:130,gain:1.5};function Oh(t,e,r,{radius:i}){let n=Math.ceil(e/4)+2+1,a=Math.ceil(r/4)+2*1+1,c=new Float32Array(n*a),l=Math.SQRT2;for(let f=1;f<a-1;f++)for(let _=1;_<n-1;_++){let y=(_-1)*4,b=(f-1)*4;c[f*n+_]=y<e&&b<r&&t[b*e+y]>40?1e6:0}let d=(f,_)=>c[_*n+f];for(let f=1;f<a-1;f++)for(let _=1;_<n-1;_++)c[f*n+_]=Math.min(d(_,f),d(_-1,f)+1,d(_,f-1)+1,d(_-1,f-1)+l,d(_+1,f-1)+l);for(let f=a-2;f>0;f--)for(let _=n-2;_>0;_--)c[f*n+_]=Math.min(d(_,f),d(_+1,f)+1,d(_,f+1)+1,d(_+1,f+1)+l,d(_-1,f+1)+l);let h=c.map(f=>Math.min(1,f*4/(i*1.5)));for(let f=0;f<c.length;f++){let _=Math.min(1,c[f]*4/i);c[f]=Math.sqrt(1-(1-_)*(1-_))}let u=os(c,n,a,Math.max(1,Math.round(i/4/8))),m=os(h,n,a,Math.round(i/4/3)),g=f=>(_,y)=>{let b=Math.max(0,Math.min(n-1.001,_/4+1)),w=Math.max(0,Math.min(a-1.001,y/4+1)),T=Math.floor(b),D=Math.floor(w),C=b-T,E=w-D,A=D*n+T;return(f[A]*(1-C)+f[A+1]*C)*(1-E)+(f[A+n]*(1-C)+f[A+n+1]*C)*E};return Object.assign(g(u),{gentle:g(m)})}function as(t,e,r,i,s,o,n){let[a,c,l,d]=e,h=l-a,u=d-c,m=Math.ceil(h/It),g=Math.ceil(u/It),f=new Uint8Array(m*g);for(let O=0;O<g;O++)for(let V=0;V<m;V++){let G=0;for(let Z=O*It;Z<Math.min(u,(O+1)*It)&&!G;Z+=2)for(let ee=V*It;ee<Math.min(h,(V+1)*It);ee+=2)if(r[Z*h+ee]>40){G=1;break}f[O*m+V]=G}let _=new Uint8Array(m*g);for(let O=0;O<g;O++)for(let V=0;V<m;V++){let G=0;for(let Z=-1;Z<=1;Z++)for(let ee=-1;ee<=1;ee++){let ue=V+ee,ve=O+Z;ue>=0&&ve>=0&&ue<m&&ve<g&&f[ve*m+ue]&&(G=1)}_[O*m+V]=G}let y=new Int32Array((m+1)*(g+1)).fill(-1),b=0;for(let O=0;O<g;O++)for(let V=0;V<m;V++)if(_[O*m+V])for(let[G,Z]of[[V,O],[V+1,O],[V,O+1],[V+1,O+1]])y[Z*(m+1)+G]<0&&(y[Z*(m+1)+G]=b++);let w=new Float32Array(b*3),T=new Float32Array(b*3),D=new Float32Array(b*2),C=new Float32Array(b),E=new Float32Array(b),A=new Uint8Array(b),x=t.poly?null:t.field&&n.fields?.[t.field]||n.field,I=x&&!t.poly?x.bones.map(O=>o.byId[O]):t.bones.map(O=>o.byId[O]),k=Math.min(x?4:3,I.length),F=new Uint8Array(b*k),U=new Float32Array(b*k),se=(O,V)=>i[Math.min(u-1,Math.max(0,Math.round(V)))*h+Math.min(h-1,Math.max(0,Math.round(O)))]/255,K=(O,V)=>fr(t,a+O-s.ox,c+V-s.oy,se(O,V),n),N=n.volume??ns,z=(Nt[t.over]??Nt[t.parent]??t).relief??.14;n.vol??={};let xe=(Nt[t.over]??t).src??t.over??t.id;if(N.bulge&&!n.vol[xe]){let O=Oh(n.whole?.[xe]??r,h,u,N);n.vol[xe]=Object.assign((V,G)=>O(V-a,G-c),{gentle:(V,G)=>O.gentle(V-a,G-c)})}let Pe=N.bulge?n.vol[xe]:null,kt=n.mean[t.over||t.id]??.5,zt=(O,V)=>{if(!Pe)return 0;let G=Pe(a+O,c+V);return N.bulge*(G-.6)+(N.gain-1)*z*(se(O,V)-kt)*G};for(let O=0;O<=g;O++)for(let V=0;V<=m;V++){let G=y[O*(m+1)+V];if(G<0)continue;let Z=Math.min(h,V*It),ee=Math.min(u,O*It),ue=a+Z-s.ox,ve=c+ee-s.oy,He=s.full?Mc:Math.min(ue,ve,s.aw-ue,s.ah-ve),Ze=Math.max(0,Math.min(1,He/Mc)),Te=Ze*Ze*(3-2*Ze),Re=K(Z,ee)+zt(Z,ee);Re=Math.min(Re,Rc+(Re-Rc)*Te),C[G]=fr(t,ue,ve,kt,n)+(Pe?N.bulge/2*Pe.gentle(a+Z,c+ee):0),w[G*3]=s.x(ue)*ni(Re),w[G*3+1]=s.y(ve)*ni(Re),w[G*3+2]=Re,E[G]=1-Te,A[G]=Z<h&&ee<u&&r[ee*h+Z]>40?1:0,D[G*2]=Z/h,D[G*2+1]=ee/u;let Ve=6,Be=(K(Z+Ve,ee)-K(Z-Ve,ee))/(2*Ve*s.s),je=-(K(Z,ee+Ve)-K(Z,ee-Ve))/(2*Ve*s.s),B=1/Math.hypot(Be,je,1);if(T[G*3]=-Be*B,T[G*3+1]=-je*B,T[G*3+2]=B,x){let oe=x.sample(ue,ve);for(let ye=0;ye<k;ye++)F[G*k+ye]=oe[ye][0],U[G*k+ye]=oe[ye][1];continue}let pe=I.map((oe,ye)=>[ye,Math.pow(1/(Lh(ue,ve,oe.headPx,oe.tailPx)+35),4)]);if(t.join){let oe=t.join,ye=Math.min(1,Math.hypot(ue-oe.at[0],ve-oe.at[1])/oe.reach),ae=ye*ye*(3-2*ye),di=pe.reduce((Mt,Ae)=>Mt+Ae[1],0);for(let Mt of pe)Mt[1]=Mt[1]/di*ae;pe[0][1]+=1-ae}pe.sort((oe,ye)=>ye[1]-oe[1]);let $e=0;for(let oe=0;oe<k;oe++)$e+=pe[oe][1];for(let oe=0;oe<k;oe++)F[G*k+oe]=pe[oe][0],U[G*k+oe]=pe[oe][1]/$e}let Ut=[];for(let O=0;O<g;O++)for(let V=0;V<m;V++)if(_[O*m+V]){let G=y[O*(m+1)+V],Z=y[O*(m+1)+V+1],ee=y[(O+1)*(m+1)+V],ue=y[(O+1)*(m+1)+V+1];Ut.push(G,ee,Z,Z,ee,ue)}return{rest:w,soft:C,nrm:T,uvs:D,pin:E,paint:A,wIdx:F,wVal:U,K:k,bones:I,indices:new Uint32Array(Ut),count:b}}function Nc(t,e,r){let{rest:i,soft:s,nrm:o,pin:n,wIdx:a,wVal:c,K:l,bones:d,count:h}=t;for(let u=0;u<h;u++){let m=i[u*3],g=i[u*3+1],f=i[u*3+2],_=s[u],y=o[u*3],b=o[u*3+1],w=o[u*3+2],T=0,D=0,C=0,E=0,A=0,x=0;for(let F=0;F<l;F++){let U=c[u*l+F];if(U<.001)continue;let se=d[a[u*l+F]].world,K=se.r,N=se.t;T+=U*(K[0]*m+K[1]*g+K[2]*_+N[0]),D+=U*(K[3]*m+K[4]*g+K[5]*_+N[1]),C+=U*(K[6]*m+K[7]*g+K[8]*f+N[2]),E+=U*(K[0]*y+K[1]*b+K[2]*w),A+=U*(K[3]*y+K[4]*b+K[5]*w),x+=U*(K[6]*y+K[7]*b+K[8]*w)}let I=n[u];if(I>0){let F=Math.min(1,I*2.5);T+=(m-T)*I,D+=(g-D)*I,C+=(f-C)*F,E+=(y-E)*I,A+=(b-A)*I,x+=(w-x)*I}let k=1/(Math.hypot(E,A,x)||1);e[u*3]=T,e[u*3+1]=D,e[u*3+2]=C,r[u*3]=E*k,r[u*3+1]=A*k,r[u*3+2]=x*k}}function Vh(t,e,r){let i=!1;for(let s=0,o=r.length-1;s<r.length;o=s++){let[n,a]=r[s],[c,l]=r[o];a>e!=l>e&&t<(c-n)*(e-a)/(l-a)+n&&(i=!i)}return i}function os(t,e,r,i){let s=Float32Array.from(t),o=new Float32Array(e*r);if(i<1)return s;for(let n=0;n<3;n++){for(let a=0;a<r;a++){let c=a*e,l=0;for(let d=-i;d<=i;d++)l+=s[c+Math.min(e-1,Math.max(0,d))];for(let d=0;d<e;d++)o[c+d]=l/(2*i+1),l+=s[c+Math.min(e-1,d+i+1)]-s[c+Math.max(0,d-i)]}for(let a=0;a<e;a++){let c=0;for(let l=-i;l<=i;l++)c+=o[Math.min(r-1,Math.max(0,l))*e+a];for(let l=0;l<r;l++)s[l*e+a]=c/(2*i+1),c+=o[Math.min(r-1,l+i+1)*e+a]-o[Math.max(0,l-i)*e+a]}}return s}function cs(t,e){let r=t.cell||4,[i,s]=e.space||e.art,[o,n]=e.offset||[0,0],a=Math.ceil(i/r),c=Math.ceil(s/r),l=new Int16Array(a*c).fill(-1),d=[t.default||"body"],h=t.regions.map(f=>{d.includes(f.bone)||d.push(f.bone);let _=f.poly.map(b=>b[0]),y=f.poly.map(b=>b[1]);return{...f,k:d.indexOf(f.bone),bb:[Math.min(..._),Math.min(...y),Math.max(..._),Math.max(...y)]}});for(let f=0;f<c;f++)for(let _=0;_<a;_++){let y=(_+.5)*r-o,b=(f+.5)*r-n;for(let w of h)if(!(y<w.bb[0]||y>w.bb[2]||b<w.bb[1]||b>w.bb[3])&&Vh(y,b,w.poly)){l[f*a+_]=w.k;break}}let u=f=>f===0?t.default_blend??40:Math.max(...h.filter(_=>_.k===f).map(_=>_.blend??40)),m=d.map((f,_)=>{let y=new Float32Array(a*c);for(let b=0;b<y.length;b++)y[b]=l[b]===_||_===0&&l[b]<0?1:0;return os(y,a,c,Math.round(u(_)/r/1.7))}),g=(f,_,y)=>{let b=Math.min(a-1.001,Math.max(0,(_+o)/r-.5)),w=Math.min(c-1.001,Math.max(0,(y+n)/r-.5)),T=Math.floor(b),D=Math.floor(w),C=b-T,E=w-D,A=D*a+T;return(f[A]*(1-C)+f[A+1]*C)*(1-E)+(f[A+a]*(1-C)+f[A+a+1]*C)*E};return{bones:d,label:l,gw:a,gh:c,cell:r,sample(f,_){let y=m.map((w,T)=>[T,g(w,f,_)]).sort((w,T)=>T[1]-w[1]).slice(0,4);for(let w of y)w[1]<.02&&(w[1]=0);let b=y.reduce((w,T)=>w+T[1],0)||1;return y[0][1]===0?[[0,1],[0,0],[0,0],[0,0]]:y.map(([w,T])=>[w,T/b]).concat([[0,0],[0,0],[0,0]]).slice(0,4)}}}var we=new URLSearchParams(location.search),gr=location.hash.slice(1)||we.get("card")||"blue-eyes-white-dragon",Nh=`../../cards/pixi3d/${gr}.json`;addEventListener("hashchange",()=>location.reload());var ds=`../../cards/jobs/${gr}/`,Bt=`${ds}layers/pixi3d/`,ls=we.has("capture"),hs=we.get("mode")||"",zc=we.has("embed"),Ie=.6,We=Math.PI/180,pr=Number(new URLSearchParams(location.search).get("self"))||.1,zh={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function li(t){return new Promise((e,r)=>{let i=new Image;i.onload=()=>{let s=document.createElement("canvas");s.width=i.width,s.height=i.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0);let n=o.getImageData(0,0,i.width,i.height).data;e({w:i.width,h:i.height,d:n})},i.onerror=()=>r(new Error("load "+t)),i.src=t})}var hi=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let i=0;i<r.length;i++)r[i]=t.d[i*4+e];return r};function Uh({data:t,width:e,height:r}){let i=new Int32Array(e*r),s=[0],o=[];for(let a=0;a<i.length;a++){if(i[a]||t[a*4+3]<=8)continue;let c=s.length;for(s.push(0),i[a]=c,o.push(a);o.length;){let l=o.pop(),d=l%e;s[c]++;for(let[h,u]of[[l-1,d>0],[l+1,d<e-1],[l-e,l>=e],[l+e,l<i.length-e]])u&&!i[h]&&t[h*4+3]>8&&(i[h]=c,o.push(h))}}let n=s.reduce((a,c)=>a+c,0)*.02;for(let a=0;a<i.length;a++)(i[a]===0||s[i[a]]<n)&&(t[a*4+3]=0)}async function Gh(){let t=document.getElementById("stage"),e=await fetch(Bt+"layers.json").then(p=>{if(!p.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return p.json()}),i=(await fetch(Nh).then(p=>{if(!p.ok)throw new Error("\u7F3A\u5C11\u914D\u7F6E\uFF1Acards/pixi3d/"+gr+".json");return p.json()})).viewer,s=hs==="climb"&&i.climb?.fields?i.climb.fields:null;if(s)for(let p of i.planes)s[p.id]&&(p.field=p.id);Oc(i),i.title&&(document.title=`${i.title} \xB7 PixiJS 3D`),document.querySelector(".bar a")?.setAttribute("href",`../#${gr}`);let o=we.get("window")==="0"&&e.window;o&&(delete e.window,delete e.bg_box);let n=Vc(e),a=Number(we.get("dpr"))||Math.min(2,devicePixelRatio||1),c=new As;await c.init({preference:we.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:a,autoDensity:!0,autoStart:!ls}),t.appendChild(c.canvas),document.body.dataset.renderer=c.renderer.name;let l=new is({intensity:.7,radius:.55}),d=new mr({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[l],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});c.stage.addChild(d);let h=new ii(c.stage,a),u=d.camera,m=Number(we.get("fitar"))||(hs==="climb"&&i.climb?i.climb.fit_ar:i.fit_ar)||.9,g=p=>{let v=t.clientWidth/Math.max(1,t.clientHeight);return v>=m?p:2*Math.atan(Math.tan(p*We/2)*m/v)/We};u.fov=g(28),u.position.set(0,0,Pt),u.lookAt({x:0,y:0,z:0});let f={x:0,y:0,z:0},_={y:1.1,back:-.5,look:.12,fov:2},y=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),b=new St({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});b.position.set(-2.6,3.4,6),b.lookAt({x:0,y:0,z:0});let w=new St({color:10467583,intensity:1.3});w.position.set(5,1.5,1.2),w.lookAt({x:0,y:0,z:0}),d.root.addChild(b,w);let T=new ie;d.root.addChild(T);let D=new ie;T.addChild(D);let C=new ie,E=new ie,A=p=>Es.load(p),x=(we.get("finish")||"secret")==="secret",[I,k,F,U]=await Promise.all([o?"face_artrect.png":"face.png","../fx.png",e.window?"bg.png":"../background.png","bg_n.png"].map(p=>A(Bt+p))),se=new Le({baseColorTexture:I,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[er]});se.textures.foilMask=k,se.data.foilMix=[1,1,.35,n.H/ci];let K=new be({geometry:new hr({width:ci,height:n.H,flipV:!0}),material:se,castShadow:!1});D.addChild(K);let[N,z,xe,Pe]=n.win,kt=N+xe/2,zt=z-Pe/2,[Ut,O,V,G]=n.bgRect,Z=new Le({baseColor:2763318,roughness:.85,metallic:0,extraBits:[ut]}),ee=[],ue=[],ve=(p,v,S,M)=>D.addChild(new be({geometry:new hr({width:p,height:v}),material:Z,position:S,rotation:M,castShadow:!1}));if(i.window_walls==="background"){let p=new Le({baseColorTexture:F,roughness:.8,doubleSided:!0,emissive:{texture:F,color:16777215,strength:.5},extraBits:[ut]}),v=.015,S=z-Pe,M=N+xe,R=(L,W,Y)=>ue.push(D.addChild(new be({castShadow:!1,material:p,geometry:new de({positions:Float32Array.from(L.flat()),normals:Float32Array.from([Y,Y,Y,Y].flat()),uvs:Float32Array.from(W.flat()),indices:new Uint32Array([0,1,2,0,2,3])})})));R([[N,z,0],[N,z,-Ie],[N,S,-Ie],[N,S,0]],[[v,0],[0,0],[0,1],[v,1]],[1,0,0]),R([[M,z,0],[M,S,0],[M,S,-Ie],[M,z,-Ie]],[[1-v,0],[1-v,1],[1,1],[1,0]],[-1,0,0]),R([[N,z,0],[M,z,0],[M,z,-Ie],[N,z,-Ie]],[[0,v],[1,v],[1,0],[0,0]],[0,-1,0]),R([[N,S,0],[N,S,-Ie],[M,S,-Ie],[M,S,0]],[[0,1-v],[0,1],[1,1],[1,1-v]],[0,1,0]),ee.push(p)}else ve(Ie,Pe,{x:N,y:zt,z:-Ie/2},{x:0,y:Math.PI/2,z:0}),ve(Ie,Pe,{x:N+xe,y:zt,z:-Ie/2},{x:0,y:-Math.PI/2,z:0}),ve(xe,Ie,{x:kt,y:z,z:-Ie/2},{x:Math.PI/2,y:0,z:0}),ve(xe,Ie,{x:kt,y:z-Pe,z:-Ie/2},{x:-Math.PI/2,y:0,z:0});let He=new Le({baseColorTexture:F,normalTexture:U,roughness:.75,emissive:{texture:F,color:16777215,strength:.5},extraBits:[er,ut]});He.data.foilMix=[.34,.33,.33,G/V];let Ze=new be({geometry:new hr({width:V,height:G,flipV:!0}),material:He,position:{x:Ut+V/2,y:O-G/2,z:-Ie},castShadow:!1});D.addChild(Ze),ue.push(Ze),D.addChild(E),E.addChild(C);let Te={mean:Object.fromEntries(e.planes.map(p=>[p.id,p.depth_mean]))};Te.volume={...ns,...i.volume,...we.has("volume")?{bulge:Number(we.get("volume")),gain:Number(we.get("volume"))?1.5:1}:{}};for(let p of mt)p.src&&Te.mean[p.src]!=null&&(Te.mean[p.id]=Te.mean[p.src]);if(i.weights&&(Te.field=cs(i.weights,e)),i.weights&&s){Te.fields={};for(let[p,v]of Object.entries(s)){let S=i.weights.regions.filter(M=>(v.keep?v.keep.includes(M.bone):!0)&&!(v.drop||[]).includes(M.bone)).map(M=>v.as?.[M.bone]?{...M,bone:v.as[M.bone]}:M);Te.fields[p]=cs({...i.weights,default:v.default??i.weights.default,default_blend:v.default_blend??i.weights.default_blend,regions:S},e)}}let Re=p=>p.src??p.id,Ve=p=>e.planes.some(v=>v.id===Re(mt.find(S=>S.id===p))),Be=new ai(n,Te,Ve),je=Number(we.get("seed"))||Math.random()*1e9|0,B,pe=hs==="climb"&&i.motion==="giant"&&!!i.climb;if(pe){let[{configure:p},{Climb:v,configure:S}]=await Promise.all([import("./giant-DOEN2VVQ.js"),import("./climb-M6PG7HH2.js")]);p(i),S(i),B=new v(Be,je,n)}else if(i.motion==="giant"){let{Giant:p,configure:v}=await import("./giant-DOEN2VVQ.js");v(i),B=new p(Be,je)}else wo(i),B=new To(Be,je);let $e=i.eye?.plane??"neck",oe=i.eye?.color??[1.6,.45,1.8],ye=new Set(i.cross_shadow||[]),ae=[],di=new Le({alphaMode:"mask",alpha:0,doubleSided:!0});for(let p of mt){let v=Re(p),S=e.planes.find(ce=>ce.id===v);if(!S)continue;let[M,R,L,W]=await Promise.all([A(`${Bt}${v}.png`),A(`${Bt}${v}_n.png`),li(`${Bt}${v}.png`),li(`${Bt}${v}_d.png`)]),Y=i.erase?.[p.over||p.id];if(Y){let[ce,De]=e.offset||[0,0],[me,ge]=S.box,_e=document.createElement("canvas");_e.width=L.w,_e.height=L.h;let X=_e.getContext("2d");X.putImageData(new ImageData(new Uint8ClampedArray(L.d),L.w,L.h),0,0),X.globalCompositeOperation="destination-out";for(let Oe of i.weights.regions)Y.includes(Oe.bone)&&(X.beginPath(),Oe.poly.forEach(([Je,Ee],ze)=>(ze?X.lineTo:X.moveTo).call(X,Je+ce-me,Ee+De-ge)),X.closePath(),X.fill());let Fe=X.getImageData(0,0,L.w,L.h);Uh(Fe),X.putImageData(Fe,0,0),L={w:L.w,h:L.h,d:Fe.data},M=ne.from(_e)}if(p.poly){(Te.whole??={})[v]??=hi(L,3);let[ce,De]=e.offset||[0,0],[me,ge]=S.box,_e=document.createElement("canvas");_e.width=L.w,_e.height=L.h;let X=_e.getContext("2d");X.putImageData(new ImageData(new Uint8ClampedArray(L.d),L.w,L.h),0,0),X.globalCompositeOperation="destination-in",X.beginPath(),p.poly.forEach(([Fe,Oe],Je)=>(Je?X.lineTo:X.moveTo).call(X,Fe+ce-me,Oe+De-ge)),X.closePath(),X.fill(),L={w:L.w,h:L.h,d:X.getImageData(0,0,L.w,L.h).data},M=ne.from(_e)}let q=as(p,S.box,hi(L,3),hi(W,0),n,Be,Te),P=new de({positions:Float32Array.from(q.rest),normals:Float32Array.from(q.nrm),uvs:q.uvs,indices:q.indices,dynamic:!0,quantizeNormals:!1}),j=p.id===$e||p.over===$e,Q=new Le({baseColorTexture:M,normalTexture:R,normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:p.rough,metallic:.1,emissive:{texture:M,color:16777215,strength:pr},extraBits:j?[er,ut,zh]:[er,ut]}),te=new be({geometry:P,material:di,castShadow:!p.over,receiveShadow:!1});if(p.over||C.addChild(te),Q.data.foilMix=[.34,.33,.33,1],j&&e.eye){let[ce,De,me]=e.eye,[ge,_e,X,Fe]=S.box;Q.data.eye=[(ce-ge)/(X-ge),(De-_e)/(Fe-_e),me/(X-ge),0],Q.data.eyeColor=[...oe,(Fe-_e)/(X-ge)]}let H=new be({geometry:P,material:Q,castShadow:!1,receiveShadow:!0});i.summon_overlays&&(H.position.z=ae.length*5e-4,te.position.z=H.position.z),C.addChild(H),ae.push({p,pl:q,geometry:P,mat:Q,mesh:H,caster:te})}let Mt=[];if(pe){let p=i.climb.shaft_depth??3.8,v=N+xe,S=z-Pe,M=xe,R=.012,L=new Le({baseColorTexture:F,roughness:.85,doubleSided:!0,emissive:{texture:F,color:16777215,strength:.5},extraBits:[ut]}),W=new Le({baseColor:328968,roughness:1,extraBits:[ut]}),Y=(P,j,Q,te=L)=>{let H=new be({castShadow:!1,material:te,visible:!1,geometry:new de({positions:Float32Array.from(P.flat()),normals:Float32Array.from([Q,Q,Q,Q].flat()),uvs:Float32Array.from(j.flat()),indices:new Uint32Array([0,1,2,0,2,3])})});D.addChild(H),Mt.push(H)},q=-M;Y([[N,z,0],[v,z,0],[v,z,q],[N,z,q]],[[0,0],[1,0],[1,1],[0,1]],[0,-1,0]),Y([[N,z,q],[v,z,q],[v,z,-p],[N,z,-p]],[[0,1-R],[1,1-R],[1,1],[0,1]],[0,-1,0]),Y([[N,S,0],[N,z,0],[N,z,q],[N,S,q]],[[0,0],[R,0],[R,1],[0,1]],[1,0,0]),Y([[N,S,q],[N,z,q],[N,z,-p],[N,S,-p]],[[0,1-R],[R,1-R],[R,1],[0,1]],[1,0,0]),Y([[v,z,0],[v,S,0],[v,S,q],[v,z,q]],[[1-R,0],[1,0],[1,1],[1-R,1]],[-1,0,0]),Y([[v,z,q],[v,S,q],[v,S,-p],[v,z,-p]],[[1-R,1-R],[1,1-R],[1,1],[1-R,1]],[-1,0,0]),Y([[N,S,0],[N,S,-p],[v,S,-p],[v,S,0]],[[0,1-R],[0,1],[1,1],[1,1-R]],[0,1,0]),Y([[N,S,-p],[N,z,-p],[v,z,-p],[v,S,-p]],[[0,0],[0,1],[1,1],[1,0]],[0,0,1],W),ee.push(L,W),window.__shaftMat=L}let Ae=null;if(i.print_ring&&e.bg_box&&e.window&&we.get("print")!=="0")try{let p=`${ds}layers/window/`,[v,S,M,R]=await Promise.all([A(p+"monster.png"),li(p+"monster.png"),li(`${Bt}torso_d.png`),new Promise((Ee,ze)=>{let et=new Image;et.onload=()=>Ee(et),et.onerror=ze,et.src=`${Bt}torso_n.png`})]),[L,W]=e.card,[Y,q]=e.art_rect,[P,j]=e.offset||[0,0],[Q,te]=e.bg_box,H=[Q-Y+P,te-q+j,Q-Y+P+S.w,te-q+j+S.h],ce=e.planes.find(Ee=>Ee.id==="torso").box,De=new Uint8Array(S.w*S.h);for(let Ee=0;Ee<S.h;Ee++)for(let ze=0;ze<S.w;ze++){let et=Math.min(M.w-1,Math.max(0,H[0]+ze-ce[0])),xi=Math.min(M.h-1,Math.max(0,H[1]+Ee-ce[1]));De[Ee*S.w+ze]=M.d[(xi*M.w+et)*4]}let me=document.createElement("canvas");me.width=S.w,me.height=S.h;let ge=me.getContext("2d");ge.fillStyle="rgb(128,128,255)",ge.fillRect(0,0,S.w,S.h),ge.drawImage(R,ce[0]-H[0],ce[1]-H[1]);let _e={id:"print",over:"torso",eps:0,bones:[],rough:.4},X=as(_e,H,hi(S,3),De,n,Be,Te),Fe=new de({positions:Float32Array.from(X.rest),normals:Float32Array.from(X.nrm),uvs:X.uvs,indices:X.indices,dynamic:!0,quantizeNormals:!1}),Oe=new Le({baseColorTexture:v,normalTexture:ne.from(me),normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:.4,metallic:.1,emissive:{texture:v,color:16777215,strength:pr},extraBits:[er,ut]});Oe.data.foilMix=[.34,.33,.33,1],Oe.data.foil=0;let Je=new be({geometry:Fe,material:Oe,castShadow:!1,receiveShadow:!0});Je.position.z=(ae.length+1)*5e-4,C.addChild(Je),Ae={p:_e,pl:X,geometry:Fe,mat:Oe,mesh:Je}}catch(p){console.warn("print ring unavailable:",p.message)}if(window.__verts=ae.reduce((p,v)=>p+v.pl.count,0),we.has("nomonster"))for(let p of ae)p.mesh.visible=p.caster.visible=!1;let us=we.get("only")?.split(","),Uc=p=>Re(p.over?mt.find(v=>v.id===p.over):p),ms=p=>!us||us.includes(Uc(p.p));for(let p of ae)ms(p)||(p.mesh.visible=!1);let Gc=ae.filter(p=>p.p.id===$e||p.p.over===$e).map(p=>p.mat),Hc=[Z,He,...ee,...ae.map(p=>p.mat),...Ae?[Ae.mat]:[]],fs=[N,z,N+xe,z-Pe],[ps,gs,qc,Kc]=n.artRect,_s=[ps,gs,ps+qc,gs-Kc],ui=pr,Rt=1,mi=!0,fi=0,Wc=()=>{let p=D.getGlobalTransform?D.getGlobalTransform():D.worldTransform,v=p.elements??p.data??p,S=[v[0],v[1],v[2],0],M=[v[4],v[5],v[6],0],R=[v[8],v[9],v[10],0],L=u.position,W=[S[0]*L.x+S[1]*L.y+S[2]*L.z,M[0]*L.x+M[1]*L.y+M[2]*L.z,R[0]*L.x+R[1]*L.y+R[2]*L.z,0],Y=B.shade?[...B.shade,1]:[1,0,1,0];for(let P of Hc)P.data.clipR0=S,P.data.clipR1=M,P.data.clipR2=R,P.data.clipCam=W,P.data.clipWin=fs,P.data.clipArt=_s,P.data.clipShade=Y;let q=Ae&&Rt>.999?1:0;for(let P of ae)P.mat.data.clipFade=[0,q,fi,0];Ae&&(Ae.mat.data.clipFade=[0,2,fi,0],Ae.mat.data.baseColor=[1,1,1,Rt],Ae.mat.emissive&&(Ae.mat.emissive.strength=pr*Rt),Ae.mesh.visible=mi&&Rt>.002)},xs=p=>{se.data.foil=p?.75:0,He.data.foil=p?.55:0;for(let v of ae)v.mat.data.foil=0;document.querySelectorAll("[data-finish]").forEach(v=>v.setAttribute("aria-pressed",String(v.dataset.finish==="secret"===p)))};if(xs(x),document.querySelectorAll("[data-finish]").forEach(p=>p.addEventListener("click",()=>xs(p.dataset.finish==="secret"))),we.get("spine")==="1")try{let{createSpineDriver:p}=await import(new URL("../src/spine-driver.js",import.meta.url).href);B.spine=await p(ds,gr,n,B),document.body.dataset.spine="1"}catch(p){console.warn("Spine unavailable, own skeleton only:",p.message),document.body.dataset.spine="missing"}let $={x:0,y:0,tx:0,ty:0},tr=we.get("pose")?.split(",").map(Number),_r=-1e9,Ne={on:!1,x:0,y:0,moved:0},xr=new si,ys=()=>pe?{rest:"card",climb:"action",out:"stand"}[B.phase]:B.plan?.name==="summon"||B.plan?.name==="recall"?"action":B.mode==="out"?"stand":"card",pi=()=>{let p=ys(),v=Bc(p),S=kc(p,B.tilt>.1);$.ty=Math.max(-v,Math.min(v,$.ty)),$.tx=Math.max(-S,Math.min(S,$.tx))};t.addEventListener("pointerdown",p=>{pe&&(Ne.on=!0,Ne.x=p.clientX,Ne.y=p.clientY,Ne.moved=0,t.setPointerCapture?.(p.pointerId))}),t.addEventListener("pointerup",()=>{Ne.on=!1}),t.addEventListener("pointermove",p=>{let v=t.getBoundingClientRect(),S=(p.clientX-v.left)/v.width*2-1,M=(p.clientY-v.top)/v.height*2-1;if(pe){if(!Ne.on)return;let R=p.clientX-Ne.x,L=p.clientY-Ne.y;Ne.x=p.clientX,Ne.y=p.clientY,Ne.moved+=Math.abs(R)+Math.abs(L),$.ty+=R*.25,$.tx+=L*.2,pi(),_r=performance.now()+4e3;return}$.ty=S*24,$.tx=M*16,_r=performance.now(),B.pointer=[S,M]}),t.addEventListener("pointerleave",()=>{B.pointer=null}),t.addEventListener("click",()=>{pe&&Ne.moved>6||B.poke()});let vs=window.__prof={ms:0,verts:0},gi=(p,v)=>{let S=performance.now();if(!tr&&!ls&&v-_r>2500){let P=(B.camK!=null?1-.55*B.camK:1)*(pe?.5:1);$.tx=Math.sin(v/1500)*8*P,$.ty=Math.sin(v/2100)*18*P}tr||pi();let M=1-Math.exp(-p*7);$.x+=($.tx-$.x)*M,$.y+=($.ty-$.y)*M;let R=ys();if(pe)B.yaw=xr.step(p,$.y,R,B.shaft?1:0,B.faceOn||0)*We,T.rotation.set(0,$.y*We,0),D.rotation.set(-(B.tilt||0)+$.x*We,0,0),B.lean=(B.tilt||0)-$.x*We;else{let P=y((B.P[2]-.08)/.35),j=xr.step(p,$.y,R,P,B.faceOn||0)*We,[Q,,te]=B.P;D.rotation.set($.x*We,$.y*We,0),E.position.set(Q,0,te),E.rotation.set(0,j,0),C.position.set(-Q,0,-te)}if(B.spine?.update(p),B.step(p),R==="stand"&&(Be.byId.root.rz+=Math.max(-.03,Math.min(.03,xr.v*-6e-4))),Be.update(),pe){let P=B.box;E.position.set(0,P.foot,0),E.rotation.set(P.rx,0,0),C.rotation.set(0,P.yaw,0),C.position.set(-P.z0*Math.sin(P.yaw),-P.depth,-P.z0*Math.cos(P.yaw));for(let j of ue)j.visible=!B.shaft;for(let j of Mt)j.visible=!!B.shaft;window.__shaftMat&&(window.__shaftMat.emissive.strength=.5+(B.flashOut??0)*2.2)}for(let P of Ae&&Ae.mesh.visible?[...ae,Ae]:ae)Nc(P.pl,P.geometry.positions,P.geometry.normals),P.geometry.attributes.aPosition.buffer.update(),P.geometry.attributes.aNormal.buffer.update();let L=B.ringK??(B.mode==="in"&&!B.plan?1:0);Rt=B.ringK!=null?L:Rt+(L-Rt)*Math.min(1,p*6),vs.ms+=(performance.now()-S-vs.ms)*.05;for(let P of Gc){let j=P.data.eye;j&&(P.data.eye=[j[0],j[1],j[2],.4+B.glow*3.2])}let W=B.P[2]>.03&&B.P[2]<.45;for(let P of ae)ye.has(P.p.id)&&(P.caster.castShadow=!W);for(let P of ae)if(P.p.fade==="out"){if(we.get("relit")==="0"){P.mesh.visible=!1;continue}let[j,Q]=i.summon_fade||[.15,.55],te=Math.max(0,Math.min(1,(B.P[2]-j)/(Q-j))),H=B.fadeK??te*te*(3-2*te);P.mat.data.baseColor=[1,1,1,H],P.mat.emissive&&(P.mat.emissive.strength=ui*H),P.mesh.visible=mi&&ms(P)&&H>.002}let Y=B.flashOut??B.flash;if(He.emissive&&(He.emissive.strength=.5+Y*1.4),l.intensity=.7+Y*.5,B.view){let P=B.view,j=Gt(P.target),Q=P.pitch*We;f.x=j[0],f.y=j[1],f.z=j[2],u.position.set(j[0]+B.shake.x*.03,j[1]+P.dist*Math.sin(Q)+B.shake.y*.03,j[2]+P.dist*Math.cos(Q)),u.lookAt(f),u.fov=g(P.fov-2.2*(B.fovKick||0)),D.position.set(0,0,-.02*B.jolt)}else if(B.camK==null)u.position.set(B.shake.x*.03,B.shake.y*.03,Pt),u.fov=g(28);else{let P=y(B.camK);u.position.set(B.shake.x*.03,B.shake.y*.03-_.y*P,Pt-_.back*P),f.y=_.look*P,f.x=0,f.z=0,u.lookAt(f),u.fov=g(28+_.fov*P-2.2*B.fovKick),D.position.y=-.025*B.jolt}Wc();{let P=[-1.1,-1.5,-.2],j=[1.1,1.5,.2];for(let Q of Be.bones){let te=Gt(Co(Q.world,Q.pivot),C);for(let H=0;H<3;H++)P[H]=Math.min(P[H],te[H]-.55),j[H]=Math.max(j[H],te[H]+.55)}b.shadow.bounds=new Ce({x:P[0],y:P[1],z:P[2]},{x:j[0],y:j[1],z:j[2]})}if(B.events?.length)for(let P of B.events.splice(0))jc(P);h.update(p,_i);let q=B.t;b.position.set(-2.6+Math.sin(q*.23)*1.2,3.4+Math.cos(q*.17)*.6,6),b.lookAt({x:0,y:0,z:0})};tr&&($.x=$.tx=tr[0],$.y=$.ty=tr[1]);function bs(p,v,S){if(!p)return[n.x(v),n.y(S),.01];let M=Be.byId[p],R=M.pivot[2],L=(Pt-R)/Pt,W=M.world,Y=[n.x(v)*L,n.y(S)*L,R];return[0,1,2].map(q=>W.r[q*3]*Y[0]+W.r[q*3+1]*Y[1]+W.r[q*3+2]*Y[2]+W.t[q])}function Gt(p,v=D){let S=v.getGlobalTransform?v.getGlobalTransform():v.worldTransform,M=S.elements??S.data??S;return[0,1,2].map(R=>M[R]*p[0]+M[4+R]*p[1]+M[8+R]*p[2]+M[12+R])}function _i(p){let v=t.getBoundingClientRect(),S=u.position,M=f,R=[M.x-S.x,M.y-S.y,M.z-S.z],L=Math.hypot(...R);R=R.map(ce=>ce/L);let W=[R[1]*0-R[2]*1,R[2]*0-R[0]*0,R[0]*1-R[1]*0],Y=Math.hypot(...W);W=W.map(ce=>ce/Y);let q=[W[1]*R[2]-W[2]*R[1],W[2]*R[0]-W[0]*R[2],W[0]*R[1]-W[1]*R[0]],P=[p[0]-S.x,p[1]-S.y,p[2]-S.z],j=P[0]*W[0]+P[1]*W[1]+P[2]*W[2],Q=P[0]*q[0]+P[1]*q[1]+P[2]*q[2],te=P[0]*R[0]+P[1]*R[1]+P[2]*R[2],H=Math.tan(u.fov*We/2);return[v.width/2+j/(te*H*v.width/v.height)*v.width/2,v.height/2-Q/(te*H)*v.height/2]}function jc(p){let v=i.giant||{},S=p.at==="feet"?(v.feet||[]).map(M=>["root",...M]):p.at==="window"?(v.window||[]).map(M=>[null,...M]):p.at==="rim"?(i.climb?.rim||[]).map(M=>[null,...M]):Array.isArray(p.at)?[[null,...p.at]]:v.points?.[p.at]?[[p.at,...v.points[p.at]]]:[];p.card&&S.push(["card"]);for(let[M,R,L]of S){let W=M==="card"?Gt(p.card,D):Gt(bs(M,R,L),M?C:D);p.dust&&h.burst("dust",W,Math.round(p.dust/S.length),p.s||.5),p.spark&&h.burst("spark",W,Math.round(p.spark/S.length),p.s||.5)}}if(ls?(window.cap={motion:B,rot:$,step(p,v=1){for(let S=0;S<v;S++)gi(p,0);c.render()},setRot(p,v){$.tx=p,$.ty=v,pi(),$.x=$.tx,$.y=$.ty},facing:xr,poke:()=>B.poke(),trigger:(p,v)=>B.trigger(p,v,1),auto(p){B.auto=p},pose(p){B.pose=p},screen(p,v,S){let M=bs(p,v,S);return[..._i(Gt(M,C)),M[2]]},config:()=>i,strain(p){let v={min:9,max:0,bad:0,n:0};for(let S of ae)if(!S.p.over&&Re(S.p)===p){let{rest:M,indices:R,uvs:L,paint:W}=S.pl,Y=S.geometry.positions,q=e.planes.find(te=>te.id===p).box,[P,j]=e.offset||[0,0],Q=(te,H,ce,De)=>te[H*3+De]-te[ce*3+De];for(let te=0;te<R.length;te+=3){let[H,ce,De]=[R[te],R[te+1],R[te+2]];if(!(W[H]||W[ce]||W[De]))continue;let me=[Q(M,ce,H,0),Q(M,De,H,0),Q(M,ce,H,1),Q(M,De,H,1)],ge=[Q(Y,ce,H,0),Q(Y,De,H,0),Q(Y,ce,H,1),Q(Y,De,H,1)],_e=me[0]*me[3]-me[1]*me[2],X=[(ge[0]*me[3]-ge[1]*me[2])/_e,(ge[1]*me[0]-ge[0]*me[1])/_e,(ge[2]*me[3]-ge[3]*me[2])/_e,(ge[3]*me[0]-ge[2]*me[1])/_e],Fe=X[0]*X[3]-X[1]*X[2],Oe=X.reduce((xi,ws)=>xi+ws*ws,0),Je=Math.sqrt(Math.max(0,Oe*Oe/4-Fe*Fe)),Ee=Math.sqrt(Oe/2+Je),ze=Fe/Ee,et=()=>[Math.round(q[0]-P+L[H*2]*(q[2]-q[0])),Math.round(q[1]-j+L[H*2+1]*(q[3]-q[1]))];v.n++,(ze<.6||Ee>1.6)&&v.bad++,ze<v.min&&(v.min=ze,v.minAt=et()),Ee>v.max&&(v.max=Ee,v.maxAt=et())}}return v},paint(p){for(let v of[b,w])v.__i??=v.intensity,v.intensity=p?0:v.__i;d.environment.intensity=p?0:.95,ui=p?1:pr;for(let v of ae)v.p.fade!=="out"&&(v.mat.emissive.strength=ui)},behind(p){fi=p?1:0},monster(p){mi=p;for(let v of ae)v.p.fade!=="out"&&(v.mesh.visible=p)},windowScreen(){let p=([v,S,M,R])=>[[v,S],[M,S],[M,R],[v,R]].map(([L,W])=>_i(Gt([L,W,0])));return{window:p(fs),art:p(_s)}}},gi(0,0),c.render(),window.captureReady=!0):c.ticker.add(p=>gi(Math.min(p.deltaMS,50)/1e3,performance.now())),zc){let p=0,v=()=>{if(clearTimeout(p),$.tx=$.ty=0,_r=performance.now(),pe)return B.start();B.mode==="out"?(B.toggle(),p=setTimeout(()=>{B.mode!=="out"&&B.toggle()},1800)):B.toggle()};addEventListener("message",S=>{S.origin===location.origin&&S.data?.hcf==="replay"&&v()}),setTimeout(v,450),parent.postMessage({hcf:"s3d",state:"ready",renderer:c.renderer.name},location.origin)}window.__fps={frames:0,t0:performance.now()},c.ticker.add(()=>{window.__fps.frames++})}Gh().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message,zc&&parent.postMessage({hcf:"s3d",state:"error",message:t.message},location.origin)});
