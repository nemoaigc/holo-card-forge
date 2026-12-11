import"./chunk-QCZRRIGP.js";import{a as ci,b as li,e as _i}from"./chunk-UY6RMRNI.js";import{$a as pi,A as Vs,Aa as ti,B as Ns,Ba as Ct,C as zs,Ca as ri,Da as si,E as V,Ea as ii,F as de,G as ee,Ga as Xt,H as ht,Ha as oi,I as Us,Ia as ni,J as Gs,Ja as ai,K as Hs,L as qs,M as Ws,N as Ks,Na as hi,O as js,Oa as rt,Va as di,Wa as ui,Xa as mi,Y as $s,Z as wt,_ as Tt,_a as fi,a as Ir,ab as Fr,b as N,ba as Yt,bb as gi,c as Ms,ca as Ie,d as Rs,db as Qt,e as Kt,ea as Mr,eb as xi,f as ze,fa as Rr,g as Fs,h as jt,ha as Ys,i as Se,j as K,k as Ue,ka as Xs,l as As,m as ie,n as Es,o as Ge,p as Ls,q as H,qa as He,r as kr,ra as qe,ta as tt,ua as Qs,va as Pe,wa as Zs,x as $t,xa as Js,z as Os,za as ei}from"./chunk-IYZTZ7FL.js";import{e as Is,f as Ht}from"./chunk-XFOYYSYP.js";import{b as qt}from"./chunk-XRCRXIQD.js";import"./chunk-F3Q4DUOW.js";import{a as ks}from"./chunk-Q2WBALNZ.js";import{g as bt,k as Bs}from"./chunk-JHHEGWGO.js";import"./chunk-367KAH2U.js";import{b as Ne,n as Ps}from"./chunk-I2ZM75GX.js";import{a as Ts,j as Gt,q as Ds,r as Br,s as Ss,w as Wt}from"./chunk-XXB7WEYN.js";import"./chunk-7UXCF2DN.js";import"./chunk-TRB2O2F4.js";import"./chunk-7PQMMIO2.js";import"./chunk-YWNNKYEG.js";import"./chunk-HSSJOAZK.js";import"./chunk-3TSDBUWL.js";import{A as Ut,C as Cs,E as Q,Q as ct,R as De,T as Ve,V as ye,W as vt,X as lt,a as ge,b as et,d as _e,e as Lt,f as Ot,g as Vt,h as Nt,n as W,o as zt,q as at,w as $,x as Pr}from"./chunk-E7WXTQDG.js";import"./chunk-EK7ODJWE.js";var yi=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],s=r.times[r.times.length-1];s>t&&(t=s)}return t}};var X=class Zt extends lt{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return Zt._empty??=(()=>{let e=new Zt({attributes:{}});return e.destroy=Ut,e})()}bounds3D;boundsSphere;get vertexCount(){return Ks(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new ht("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),s="";for(let i=0;i<r.length;i++){let o=r[i],n=e[o];n.instance||(s+=`${o}:${n.format}|`)}return this._attributeKey=s,s}constructor(e){e={...Zt.defaultOptions,...e};let{positions:r,uvs:s,normals:i,tangents:o,joints:n,weights:a,colors:c,colors1:h}=e,d=e.shrinkBuffersToFit,l={};if(e.attributes)l=e.attributes;else if(e.interleave)l=Ws(e,d);else{let u=(m,f,g,C,x)=>{let T=Gs(m,f,g,C,x);if(!T)return;let y=new vt({data:T.data,label:`attribute-mesh-${f.toLowerCase().substring(1)}`,shrinkToFit:d,usage:ye.VERTEX|ye.COPY_DST});l[f]={buffer:y,format:T.format,stride:T.size*T.data.BYTES_PER_ELEMENT,offset:0}};u(r,"aPosition",3),u(s,"aUV",2),u(i,"aNormal",3,"norm",e.quantizeNormals??!0),u(o,"aTangent",4,"norm",e.quantizeTangents??!0),u(n,"aJoints",4,"int"),u(a,"aWeights",4,"norm"),u(c,"aColor",4,"norm"),u(h,"aColor1",4,"norm")}if(super({attributes:l,indexBuffer:e.indices instanceof vt?e.indices:js(e.indices,l,d),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(u=>!!u.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:u,format:m}=Us(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=qs(u)}else this.bounds3D=new ie;this.boundsSphere=new ee().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let i=0;i<r.length;i++)r[i].unload();if(super.unload(),e===null&&!this.dynamic)return;let s=this._meshes.items;for(let i=0;i<s.length;i++)s[i]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function vi(t){return t.geometry instanceof X}function Jt(t,e){return e===null?null:typeof e=="string"?e==="box"?vi(t)?t.geometry.bounds3D:Ls(t,new ie,!1):e==="geometry"?vi(t)?t.geometry:(W("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(W(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof ie?e:e instanceof ee?e.radius<0?(W("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof X||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(W("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var Ar=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var Er=new ee,te=class bi extends H{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=X.EMPTY,material:s=tt.EMPTY,skeleton:i,castShadow:o,receiveShadow:n,billboardMode:a,weights:c,hitVolume:h,width:d,height:l,depth:u,parent:m,...f}={...bi.defaultOptions,...$(e)};super({label:"Mesh3D",...f}),this._geometry=r,this._material=s,this._updatePlaceholderMask(),this.skeleton=i,o&&(this._enabledPassBits=V.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new Ar(c??new Float32Array(r.morphTargetCount))),h!==void 0&&(this.hitVolume=h),d!==void 0&&(this.width=d),l!==void 0&&(this.height=l),u!==void 0&&(this.depth=u),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=Jt(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,s=r>0?new Ar(new Float32Array(r)):void 0;this._morph=s;let i=this._view3d;i&&(e&&!s?i._morphedMeshes.remove(this):!e&&s&&i._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===X.EMPTY||this._material===tt.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&V.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(V.SHADOW):this._disablePassBit(V.SHADOW)}enablePass(e){this._enablePassBit(kr.getOrAllocate(e))}disablePass(e){let r=kr.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(V.TRANSPARENT|V.TRANSMISSION)?r&~V.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new ee;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(Er.copyFrom(r.boundsSphere),Er.radius+=r._morphBoundsExpansion,Er.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,s=this.worldTransform;if(r.writeWorldTransform(e,s.elements64),r.writesSpheres){let i=this._geometry;r.writeBoundingSphere(e,s.elements,0,i,this._morph?i._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,Ge(e,"geometry")&&this._destroyGeometry(),Ge(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var wi=class er{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let s=0;s<r.tracks.length;s++)r.tracks[s].valueSize>er._scratchBuffer.length&&(er._scratchBuffer=new Float32Array(r.tracks[s].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,s=this.time+e*this.animationSpeed;(s>=r||s<0)&&(this.loop?r>0?(s%=r,s<0&&(s+=r),this._looped=!0):s=0:(s=s<0?0:r,this._completed=!0,this.stop())),this.time=s;let i=this.weight;if(i===0)return;let o=er._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let h=0;h<n.length;h++){let d=n[h],l=a[h];if(!l)continue;let u=c[h];if(!l.dirty)c[h]=d.evaluate(this.time,u,l.values),l.weight=i,l.dirty=!0;else{c[h]=d.evaluate(this.time,u,o);let m=l.weight+i;m>0&&d.blendInto(l.values,o,i/m),l.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,s=this._trackIndices;for(let i=0;i<e.length;i++){let o=r[i];s[i]=e[i].evaluate(this.time,s[i],o.values),o.binding.apply(o.values)}}};var re=class{};var Ti=class extends re{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let s=0;s<r;s++)e[s]=t[s]}};var Ci=class extends re{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var Di=class extends re{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],s=t[2],i=t[3],o=e*e+r*r+s*s+i*i;if(o===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(o);this._target.set(e*n,r*n,s*n,i*n)}};var Si=class extends re{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Ii=class extends re{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,s=t[0],i=t[1],o=t[2],n=t[3],a=s*s+i*i+o*o+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=s*c,r[e+1]=i*c,r[e+2]=o*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var Pi=class extends re{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Bi=class extends re{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var ki=class extends re{apply(){}};function Mi(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let i=t.boneIndex;switch(t.channel){case"position":return new Si(t.skeleton,i*3);case"quaternion":return new Ii(t.skeleton,i*4);case"scale":return new Pi(t.skeleton,i*3)}}let e=t.target;if(!e)return new ki;let r=t.channel,s=e[r];return s instanceof N||s instanceof Es?new Bi(s):s instanceof Ue||s instanceof As?new Di(s):typeof s=="number"?new Ci(e,r):La(s)?new Ti(s):new ki}function La(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var Ri=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var Fi=class Ai{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:s,nodeMap:i,autoUpdate:o,autoPlay:n}={...Ai.defaultOptions,...$(e)};this.target=r,this._nodeMap=i,this._autoUpdate=o,s&&this.addAnimations(s);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,s])=>this._animations.set(r,s)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let s=0;s<e.length;s++)e[s].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let s=this._animations.get(e);if(!s)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=s}let r=this._stateCache.get(e);return r||(r=new wi(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let s=0;s<r.length;s++)e._accumulators[s]=this._getAccumulator(r[s])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,s=this._states,i=s.length;this._updating=!0;for(let a=0;a<i;a++)s[a]._update(r);let o=this._accumulatorList,n=o.length;for(let a=0;a<n;a++){let c=o[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<i;a++)if(s[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let s=0;s<e.length;s++)e[s].playing&&(e[r++]=e[s]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(Br.shared.add(this._onTick,void 0,Ds.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(Br.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let s=r.split("."),i=s.pop(),o=s.join("."),n,a,c=-1;if(this._nodeMap){let l=parseInt(o,10);if(!isNaN(l)){let u=this._nodeMap[l];u&&(u instanceof H?n=u:(a=u.skeleton,c=u.boneIndex))}}if(!n&&!a){let l=Ei(this.target,o);n=l?.node,a=l?.skeleton,c=l?.boneIndex??-1}let h=Mi({target:n,channel:i,skeleton:a,boneIndex:c}),d=new Ri(h,e.valueSize);return this._accumulators[r]=d,this._accumulatorList.push(d),d}};function Ei(t,e){if(t.label===e)return{node:t};if(t instanceof te&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let s=Ei(r,e);if(s)return s}}function Oa(t,e,r){let s=0,i=r;for(;i-s>1;){let o=s+i>>1;t[o]<=e?s=o:i=o}return s}var dt=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let s=this.valueSize;for(let i=0;i<s;i++)t[i]+=(e[i]-t[i])*r}evaluate(t,e,r){let s=this.times,i=this.values,o=s.length,n=this.valueSize;if(t<=s[0]){if(this.interpolation==="CUBICSPLINE"){let l=n;for(let u=0;u<n;u++)r[u]=i[l+u]}else for(let l=0;l<n;l++)r[l]=i[l];return 0}if(t>=s[o-1]){if(this.interpolation==="CUBICSPLINE"){let l=(o-1)*3*n+n;for(let u=0;u<n;u++)r[u]=i[l+u]}else{let l=(o-1)*n;for(let u=0;u<n;u++)r[u]=i[l+u]}return o-2}for(s[e]>t&&(e=Oa(s,t,e));e<o-1&&s[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let l=e*n;for(let u=0;u<n;u++)r[u]=i[l+u];return e}let c=s[e],h=s[a]-c,d=(t-c)/h;return this.interpolate(e,a,d,h,r),e}interpolate(t,e,r,s,i){let o=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,h=e*a,d=r*r,l=d*r,u=3*d-2*l,m=l-d,f=1-u,g=m-d+r;for(let C=0;C<n;C++){let x=o[c+n+C],T=o[c+n*2+C]*s,y=o[h+C]*s,v=o[h+n+C];i[C]=f*x+g*T+u*v+m*y}}else{let a=t*n,c=e*n;for(let h=0;h<n;h++){let d=o[a+h],l=o[c+h];i[h]=d+(l-d)*r}}}};var Li=class extends dt{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let s=t[0],i=t[1],o=t[2],n=t[3],a=e[0],c=e[1],h=e[2],d=e[3];s*a+i*c+o*h+n*d<0&&(a=-a,c=-c,h=-h,d=-d),t[0]=s+(a-s)*r,t[1]=i+(c-i)*r,t[2]=o+(h-o)*r,t[3]=n+(d-n)*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);let o=i[0],n=i[1],a=i[2],c=i[3],h=1/Math.sqrt(o*o+n*n+a*a+c*c);i[0]*=h,i[1]*=h,i[2]*=h,i[3]*=h}else Ue.slerpFlat(i,0,this.values,t*4,this.values,e*4,r)}};var tr=class extends dt{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);return}let o=this.values,n=t*3,a=e*3,c=o[n],h=o[n+1],d=o[n+2];i[0]=c+(o[a]-c)*r,i[1]=h+(o[a+1]-h)*r,i[2]=d+(o[a+2]-d)*r}};var Oi=["right","left","top","bottom","front","back"],Vi={extension:{type:ge.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return ze(t,".cubemap")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=await Promise.all(Oi.map(async c=>{let h=i+s[c];return[c,await r.load({src:h,parser:"texture"})]})),n=Object.fromEntries(o),a=qt.basename(t,".cubemap");return Se.from({faces:n,label:a})},async unload(t,e,r){let s=t.source.faces,i=Oi.map(o=>s[o]._sourceOrigin);t.destroy(!0),await r.unload(i)}};var rr={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function sr(t,e){if(e!==3)return t;let r=t.constructor,s=t.length/3,i=new r(s*4),o=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<s;n++){let a=n*3,c=n*4;i[c]=t[a],i[c+1]=t[a+1],i[c+2]=t[a+2],i[c+3]=o}return i}var Lr={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var Va="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Na;function Ni(){return Na??=URL.createObjectURL(new Blob([Va],{type:"text/javascript;charset=utf-8"}))}var Be,za=0,ir={},ut={};function zi(t){for(let e in ut)ut[e](new Error(`Draco worker: ${t}`)),delete ir[e],delete ut[e];Be?.terminate(),Be=void 0}function Ua(){return Be||(Be=new Worker(Ni()),Be.onmessage=t=>{let{id:e,success:r,indices:s,attributes:i,error:o}=t.data;r&&s&&i?ir[e]?.({indices:s,attributes:i}):ut[e]?.(new Error(o??"Draco decode failed")),delete ir[e],delete ut[e]},Be.onerror=t=>zi(t.message||"uncaught error"),Be.onmessageerror=()=>zi("message deserialization failed"),Be.postMessage({type:"init",jsUrl:Lr.jsUrl,wasmUrl:Lr.wasmUrl})),Be}function Ui(t,e){let r=Ua(),s=za++;return new Promise((i,o)=>{ir[s]=i,ut[s]=o,r.postMessage({type:"decode",id:s,bufferViewBytes:t,attributeIds:e},[t])})}async function Gi(t,e,r,s){let i=t.bufferViews[s.bufferView],o=e[i.buffer],n=i.byteOffset??0,a=o.slice(n,n+i.byteLength),c={},h=Object.keys(s.attributes);for(let u=0;u<h.length;u++){let m=h[u],f=r.attributes[m];if(f===void 0)continue;let g=t.accessors[f];c[m]={dracoId:s.attributes[m],componentType:g.componentType}}let d=await Ui(a,c),l={indices:d.indices};for(let u=0;u<h.length;u++){let m=h[u];if(!d.attributes[m])continue;let f=rr[m];if(f){let g=d.attributes[m];l[f]=f==="colors"||f==="colors1"?sr(g,t.accessors[r.attributes[m]].type==="VEC3"?3:4):g}else Ie(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return l}var Or;function Ga(){return Or||(Or=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),Or}async function Hi(t,e){let r=t.bufferViews;if(!r)return;let s=await Ga();await Promise.all(r.map(async i=>{let o=i.extensions?.EXT_meshopt_compression??i.extensions?.KHR_meshopt_compression;if(!o)return;let n=e[o.buffer],a=new Uint8Array(n,o.byteOffset??0,o.byteLength),c=await s.decodeGltfBufferAsync(o.count,o.byteStride,a,o.mode,o.filter??"NONE"),h=e.length;e.push(c.buffer),i.buffer=h,i.byteOffset=0,i.byteLength=o.count*o.byteStride,delete i.extensions?.EXT_meshopt_compression,delete i.extensions?.KHR_meshopt_compression}))}async function or(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await Hi(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let s=new Map,i=[];for(let o=0;o<r.length;o++){let n=r[o].buffer;s.has(n)||(s.set(n,i.length),i.push(e[n]))}for(let o=0;o<r.length;o++)r[o].buffer=s.get(r[o].buffer);e.length=0;for(let o=0;o<i.length;o++)e.push(i[o])}var nr=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!wt.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var Ha={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},qa={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},ar={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function qi(t){let e=Ha[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=qa[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let s=t.componentType===5126,i=e===3?s?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${i}`}var Vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wa={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Wi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function ke(t,e,r,s=!1){let i=t.accessors[r];if(i.sparse)return Ka(t,e,r);let o=t.bufferViews[i.bufferView],n=e[o.buffer],a=i.componentType,c=Vr[a],h=Wi[i.type],d=(o.byteOffset??0)+(i.byteOffset??0),l=Wa[a],u=h*l,m=o.byteStride??u,f=i.count;if(m===u){let v=new c(n,d,f*h);return s?v.slice():v}let g=new c(n),C=d/l,x=m/l,T=new c(f*h),y=0;for(let v=0;v<f;v++){let D=C+v*x;for(let b=0;b<h;b++)T[y++]=g[D+b]}return T}function Ka(t,e,r){let s=t.accessors[r],i=s.sparse,o=s.componentType,n=Vr[o],a=Wi[s.type],c=s.count*a,h=new n(c);if(s.bufferView!==void 0){let g=t.bufferViews[s.bufferView],C=(g.byteOffset??0)+(s.byteOffset??0);h.set(new n(e[g.buffer],C,c))}let d=t.bufferViews[i.indices.bufferView],l=Vr[i.indices.componentType],u=new l(e[d.buffer],(d.byteOffset??0)+(i.indices.byteOffset??0),i.count),m=t.bufferViews[i.values.bufferView],f=new n(e[m.buffer],(m.byteOffset??0)+(i.values.byteOffset??0),i.count*a);if(a===3)for(let g=0;g<i.count;g++){let C=u[g]*3,x=g*3;h[C]=f[x],h[C+1]=f[x+1],h[C+2]=f[x+2]}else for(let g=0;g<i.count;g++){let C=u[g]*a,x=g*a;for(let T=0;T<a;T++)h[C+T]=f[x+T]}return h}var ja={translation:tr,rotation:Li,scale:tr},$a={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function ji(t,e,r){t.animations&&t.animations.forEach((s,i)=>{let o=[];s.channels.forEach(a=>{let c=s.samplers[a.sampler],h=a.target,d=Ya(h,c,t,e);d&&o.push(d)});let n=s.name||`anim_${i}`;r.animations[n]=new yi({label:n,tracks:o})})}function Ki(t,e,r){let s=ke(t,e,r);if(s instanceof Float32Array)return s;let i=t.accessors[r],o=s,n=new Float32Array(o.length);if(i.normalized===!0){let a=ar[i.componentType]??1;if(i.componentType===5120||i.componentType===5122)for(let c=0;c<o.length;c++){let h=o[c]*a;n[c]=h<-1?-1:h}else for(let c=0;c<o.length;c++)n[c]=o[c]*a}else n.set(o);return n}function Ya(t,e,r,s){let i=Ki(r,s,e.input),o=Ki(r,s,e.output),n=`${t.node.toString()}.${$a[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=i.length>0?o.length/i.length:1,h=a==="CUBICSPLINE"?c/3:c;return new dt({label:n,times:i,values:o,interpolation:a,valueSize:h})}return new(ja[t.path]??tr)({label:n,times:i,values:o,interpolation:a})}function $i(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let i=r.perspective;return{fov:i.yfov*Lt,near:i.znear,far:i.zfar,mode:0}}let s=r.orthographic;return{orthographicSize:s.xmag,near:s.znear,far:s.zfar,mode:1}})}var Dt={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var st={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var Nr={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var Yi=class extends tt{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new $t({});let e=[Nr,st,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[Nr,st];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(Dt),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var Xi={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function Me(t){let e=Object.entries(t),r=e.filter(([,i])=>i.kind==="colour");class s{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(o){this._material=o,this._data=o.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=_e.shared.setValue([He(c[0]),He(c[1]),He(c[2])]).toNumber()}}}for(let[i,o]of e){let n;switch(o.kind){case"lane":{let{field:a,lane:c}=o;n={get(){return this._data[a][c]},set(h){let d=this._data[a];d[c]!==Math.fround(h)&&(d[c]=h,this._material.update())}};break}case"scalar":{let{field:a}=o;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[i]},set(a){let c=_e.shared.setValue(a);this._tints[i]=c.toNumber(),qe(this._colours[i],0,c),this._material.update()}};break;case"texture":{let{slot:a}=o;n={get(){return this._material.textures[a]}},o.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(s.prototype,i,n)}return s}function We(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var Qi=Me({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var Zi="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",Ji="normalize(gl_FrontFacing ? vNormal : -vNormal)";function eo(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${Zi}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${Zi};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${Ji}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${Ji};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[Pe,Qs]:[Pe],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var to=eo(!1),ro=eo(!0);var zr={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var so={name:"iridescence",requires:[Pe],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var Xa=`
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
`;function io(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${Xa}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var Ur=io({name:"pbrLighting",requires:[Pe],preLighting:{gpu:`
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
`}});var cr={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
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
`}}};var oo={name:"sheen",requires:[Pe],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var no={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var ao={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var co={name:"transmission",requires:[ao],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var Qa=Me({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),Za=Me({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),Ja=Me({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),ec=Me({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),tc=Me({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),rc=Me({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),ve=class extends tt{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:s,transmission:i,clearcoat:o,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),i&&(this._passBit=this._passBit&~V.MATERIAL_PASS_MASK|V.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??$s,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(Xi)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(no)),s&&(c.iridescence=s.texture??s.thicknessTexture,this._featureBits.push(so)),i&&(c.transmission=i.texture,c.thickness=i.thicknessTexture,this._featureBits.push(co)),o&&(c.clearcoat=o.texture,c.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(c.clearcoatNormal=o.normalTexture,this._featureBits.push(ro)):this._featureBits.push(to)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(oo)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(Js)):this._featureBits.push(Zs)),this._deriveLayoutFromBits([cr,st,...this._featureBits,...this.extraBits],c);let h=this.data;h.pbrParams[0]=t.metallic??0,h.pbrParams[1]=t.roughness??1,h.pbrParams[2]=t.occlusionStrength??1,h.pbrParams[3]=t.ior??1.5,h.normalScale=t.normalScale??1,h.transmissionVolume[2]=1e10;let d=h.attenuationColorIrid;if(qe(d,0,_e.shared.setValue(16777215)),d[3]=1.3,e){let l=this.emissive=new Qi(this);l.color=e.color??16777215,l.strength=e.strength??1}if(r){let l=this.specular=new Qa(this);l.color=r.color??16777215,l.factor=r.factor??1}if(s){let l=this.iridescence=new Za(this);l.factor=s.factor??1,l.ior=s.ior??1.3,l.thicknessMaximum=s.thicknessMaximum??400,l.thicknessMinimum=s.thicknessMinimum??0}if(i){let l=this.transmission=new Ja(this);l.factor=i.factor??1,l.thickness=i.thickness??0,l.attenuationDistance=i.attenuationDistance??1e10,l.attenuationColor=i.attenuationColor??16777215}if(o){let l=this.clearcoat=new ec(this);l.factor=o.factor??1,l.roughness=o.roughness??0,l.normalScale=o.normalScale??1}if(n){let l=this.sheen=new tc(this);l.color=n.color??16777215,l.roughness=n.roughness??0}if(a){let l=this.anisotropy=new rc(this);l.strength=a.strength??1,l.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,s=this._descriptorByEnvKey[r];if(s)return s;let i=[cr,e],o=[cr,e];return t.environment!==null&&(i.push(zr),o.push(zr)),i.push(Ur),o.push(Ur),i.push(st),o.push(st),i.push(...this._featureBits),o.push(...this._featureBits),i.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(i.push(Dt),o.push(Dt)),s=new $t({}),s.update({bitsGpu:i,bitsGl:o}),this._descriptorByEnvKey[r]=s,s}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:s,clearcoat:i,sheen:o,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&We(t),specular:e&&We(e),iridescence:r&&We(r),transmission:s&&We(s),clearcoat:i&&We(i),sheen:o&&We(o),anisotropy:n&&We(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function sc(t){let e=t.pbrMetallicRoughness,r=t.extensions,s=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let i of s){let o=i?.extensions?.KHR_texture_transform;if(o)return o}}var lr=new Set;function se(t,e,r){if(!e)return;let s=e.texCoord??0;if(s!==0){let o=`binding:${t}:${s}`;lr.has(o)||(lr.add(o),W(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${s}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let i=e.extensions?.KHR_texture_transform?.texCoord;if(i!==void 0&&i!==s){let o=`transform:${t}:${i}`;lr.has(o)||(lr.add(o),W(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${s}, transform=${i}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function ic(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;se("baseColorTexture",r?.baseColorTexture,e),se("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),se("normalTexture",t.normalTexture,e),se("occlusionTexture",t.occlusionTexture,e),se("emissiveTexture",t.emissiveTexture,e),se("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),se("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),se("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),se("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),se("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),se("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),se("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),se("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),se("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),se("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function oc(t){let e=t.name??"<unnamed>";se("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function lo(t){let[e,r]=t.offset??[0,0],[s,i]=t.scale??[1,1],o=t.rotation??0,n=Math.cos(o),a=Math.sin(o);return new Nt(s*n,s*a,-i*a,i*n,e,r)}function ho(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function Ke(t){return[He(t[0]),He(t[1]),He(t[2])]}function nc(t,e){oc(t);let r={alphaMode:ho(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},s=t.pbrMetallicRoughness;s?.baseColorFactor!==void 0&&(r.baseColor=Ke(s.baseColorFactor),r.alpha=s.baseColorFactor[3]),s?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[s.baseColorTexture.index]);let i=s?.baseColorTexture?.extensions?.KHR_texture_transform;return i&&(r.uvTransform=lo(i)),new Yi(r)}function ac(t,e){ic(t);let r={alphaMode:ho(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let l={color:Ke(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(l.texture=e.textures[t.emissiveTexture.index]),r.emissive=l}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let l=t.pbrMetallicRoughness;l.baseColorFactor!==void 0&&(r.baseColor=Ke(l.baseColorFactor),r.alpha=l.baseColorFactor[3]),l.metallicFactor!==void 0&&(r.metallic=l.metallicFactor),l.roughnessFactor!==void 0&&(r.roughness=l.roughnessFactor),l.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[l.baseColorTexture.index]),l.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[l.metallicRoughnessTexture.index])}let s=sc(t);s&&(r.uvTransform=lo(s));let i=t.extensions?.KHR_materials_transmission;if(i){let l={factor:i.transmissionFactor??0};i.transmissionTexture&&(l.texture=e.textures[i.transmissionTexture.index]);let u=t.extensions?.KHR_materials_volume;u&&(l.thickness=u.thicknessFactor??0,l.attenuationDistance=u.attenuationDistance??1/0,l.attenuationColor=Ke(u.attenuationColor??[1,1,1]),u.thicknessTexture&&(l.thicknessTexture=e.textures[u.thicknessTexture.index])),r.transmission=l,((l.factor??0)>0||l.texture!==void 0)&&r.alphaMode!=="opaque"&&(W(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let o=t.extensions?.KHR_materials_ior;o&&(r.ior=o.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let l={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},u=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;u!==void 0&&(l.texture=e.textures[u]),m!==void 0&&(l.thicknessTexture=e.textures[m]),r.iridescence=l,u!==void 0&&m!==void 0&&u!==m&&W(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let l={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(l.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(l.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(l.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(l.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=l}let c=t.extensions?.KHR_materials_sheen;if(c){let l={color:Ke(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},u=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;u!==void 0&&(l.texture=e.textures[u]),m!==void 0&&(l.roughnessTexture=e.textures[m]),r.sheen=l,u!==void 0&&m!==void 0&&u!==m&&W(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let h=t.extensions?.KHR_materials_specular;if(h){let l={factor:h.specularFactor??1,color:Ke(h.specularColorFactor??[1,1,1])},u=h.specularColorTexture?.index,m=h.specularTexture?.index;u!==void 0&&(l.colorTexture=e.textures[u]),m!==void 0&&(l.texture=e.textures[m]),r.specular=l,u!==void 0&&m!==void 0&&u!==m&&W(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let d=t.extensions?.KHR_materials_anisotropy;if(d){let l={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0},u=d.anisotropyTexture?.index;u!==void 0&&(l.texture=e.textures[u]),r.anisotropy=l}return new ve(r)}function cc(t,e){return t.extensions?.KHR_materials_unlit?nc(t,e):ac(t,e)}function uo(t,e){let r=t.materials??[];r.forEach((s,i)=>{let o=cc(s,e);o.label=s.name,e.materials[i]=o,s.name&&(e.material[s.name]=o)}),t.meshes?.some(s=>s.primitives.some(i=>i.material===void 0))&&(e.materials[r.length]=new ve({metallic:1,roughness:1}))}var lc={directional:0,point:1,spot:2};function mo(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let s=r.spot?.outerConeAngle??Math.PI/4,i=r.spot?.innerConeAngle??0;return{name:r.name,color:Ke(r.color??[1,1,1]),intensity:r.intensity,type:lc[r.type],range:r.range??0,coneAngle:s*Lt,penumbra:s>0?Math.max(0,Math.min(1,1-i/s)):0}}))}var hr=5126,hc={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function dc(t,e,r){let s={},i=r.extensions?.KHR_draco_mesh_compression;if(i)Object.assign(s,await Gi(t,e,r,i));else{if(r.indices!==void 0){let a=ke(t,e,r.indices);s.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=rr[a];if(c){let h=r.attributes[a],d=ke(t,e,h),l=t.accessors?.[h];if((c==="colors"||c==="colors1")&&l){s[c]=sr(d,l.type==="VEC3"?3:4);continue}s[c]=d}else Ie(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=uc(t,e,r.targets);a&&(s.morphTargets=a)}}let o=r.attributes.TEXCOORD_0;o!==void 0&&t.accessors&&(s.uvs=fo(s.uvs,t.accessors[o]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];s.positions=fo(s.positions,a);let{min:c,max:h}=a;if(c&&h){let d=a.normalized?ar[a.componentType]:1;s.bounds3D=new ie(new N(c[0]*d,c[1]*d,c[2]*d),new N(h[0]*d,h[1]*d,h[2]*d))}else if(a.componentType!==hr)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return s.topology=hc[r.mode??4],new X(s)}function fo(t,e){return e.componentType===hr||!ArrayBuffer.isView(t)?t:{buffer:new vt({data:e.type==="VEC3"?Hs(t):t,usage:ye.VERTEX|ye.COPY_DST}),format:qi(e)}}function uc(t,e,r){let s=[],i=0;for(let o=0;o<r.length;o++){let n=r[o].POSITION;if(n===void 0){W(`[@pixi/3d] morph target ${o} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==hr){W(`[@pixi/3d] morph target ${o} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:ke(t,e,n,!0)},h=r[o].NORMAL;if(h!==void 0){let d=t.accessors?.[h];d&&d.componentType!==hr?W(`[@pixi/3d] morph target ${o} has non-float NORMAL deltas; morphing positions only.`):(c.normals=ke(t,e,h,!0),i++)}s.push(c)}if(i>0&&i<s.length){W("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let o of s)o.normals=void 0}return s.length>0?s:void 0}async function po(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(s,i)=>{let o=await Promise.all(s.primitives.map(a=>dc(t,e,a))),n=o[0]?.morphTargetCount??0;for(let a=1;a<o.length;a++)o[a].morphTargetCount!==n&&W(`[@pixi/3d] mesh ${i} primitive ${a} has ${o[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[i]=o,s.name&&o.length>0&&(r.geometry[s.name]=o[0])}))}function go(t,e){t.nodes&&(e.nodes=t.nodes.map((r,s)=>{let i=r.children??[],o={label:r.name||`node_${s}`,children:i};if(r.matrix&&r.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),mc(r.matrix,o.position,o.rotation,o.scale)):(r.translation&&(o.position=new Float32Array(r.translation)),r.scale&&(o.scale=new Float32Array(r.scale)),r.rotation&&(o.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(o.camera=r.camera),r.mesh!==void 0){o.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;o.materials=n.primitives.map(h=>h.material??a);let c=r.weights??n.weights;c&&(o.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(o.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(o.visible=!1)),r.skin!==void 0&&(o.skin=r.skin),o}))}function mc(t,e,r,s){let i=t,o=Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]),n=Math.sqrt(i[4]*i[4]+i[5]*i[5]+i[6]*i[6]),a=Math.sqrt(i[8]*i[8]+i[9]*i[9]+i[10]*i[10]);i[0]*(i[5]*i[10]-i[9]*i[6])-i[4]*(i[1]*i[10]-i[9]*i[2])+i[8]*(i[1]*i[6]-i[5]*i[2])<0&&(o=-o),e[0]=i[12],e[1]=i[13],e[2]=i[14];let c=1/o,h=1/n,d=1/a,l=i[0]*c,u=i[1]*c,m=i[2]*c,f=i[4]*h,g=i[5]*h,C=i[6]*h,x=i[8]*d,T=i[9]*d,y=i[10]*d,v=l+g+y;if(v>0){let D=.5/Math.sqrt(v+1);r[3]=.25/D,r[0]=(C-T)*D,r[1]=(x-m)*D,r[2]=(u-f)*D}else if(l>g&&l>y){let D=2*Math.sqrt(1+l-g-y);r[3]=(C-T)/D,r[0]=.25*D,r[1]=(f+u)/D,r[2]=(x+m)/D}else if(g>y){let D=2*Math.sqrt(1+g-l-y);r[3]=(x-m)/D,r[0]=(f+u)/D,r[1]=.25*D,r[2]=(T+C)/D}else{let D=2*Math.sqrt(1+y-l-g);r[3]=(u-f)/D,r[0]=(x+m)/D,r[1]=(T+C)/D,r[2]=.25*D}s[0]=o,s[1]=n,s[2]=a}function _o(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var je=new K,fc=new K,pc=new K,St=new N,It=new Ue,Gr=new N,gc=new N(1,1,1),_c=1e-6;function yo(t,e,r){if(!t.skins){r.skins=[];return}let s=yc(t.nodes),i=new Map,o=[],n=[],a=t.skins.map(d=>({skinRaw:d,parentNode:vc(d.joints,s),nodes:[]})),c=d=>{if(d.nodes=wc(d.skinRaw.joints,d.parentNode,s),!!r.nodes)for(let l of d.nodes){if(vo(t.nodes,l,i))continue;let u=r.nodes[l];u&&(u.isJoint=!0)}};a.forEach(c);let h=!0;for(;h;){h=!1;for(let d of a){let l=bc(d.parentNode,s,t.nodes,r.nodes);l!==d.parentNode&&(d.parentNode=l,c(d),h=!0)}}for(let{skinRaw:d,parentNode:l,nodes:u}of a){let m=ke(t,e,d.inverseBindMatrices),f=d.joints,g=new Map;u.forEach((b,F)=>g.set(b,F));let C=u.length,x=new Int16Array(C),T=new Int32Array(C);for(let b=0;b<C;b++){let F=u[b],k=s[F];T[b]=F;let p=g.get(k);x[b]=p!==void 0?p:-1}let y=new Int16Array(f.length);for(let b=0;b<f.length;b++)y[b]=g.get(f[b]);let v=u.map(b=>t.nodes?.[b]?.name||`node_${b}`),D=o.findIndex(b=>xo(b.skeletonNodes,T)&&xo(b.inverseBindMatrices,m));if(D!==-1){n.push(D);continue}n.push(o.length),o.push({name:d.name,inverseBindMatrices:m,skeletonParent:x,skeletonNodes:T,skeletonJoints:y,skeletonLabels:v,parentNode:l,bindShapeMatrix:xc(f[0],l,s,r.nodes,m)})}if(r.skins=o,r.nodes)for(let d of r.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function xc(t,e,r,s,i){if(t===void 0||!s)return;je.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let h=s[c];h&&(h.position?St.fromArray(h.position):St.set(0,0,0),h.rotation?It.fromArray(h.rotation):It.set(0,0,0,1),je.premultiply(fc.compose(St,It,h.scale?Gr.fromArray(h.scale):gc)))}je.multiply(pc.fromArray(i));let o=je.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(o[c]-(c%5===0?1:0))<_c;if(n)return;let a=je.determinant();if(!(a===0||!Number.isFinite(a)))return je.decompose(St,It,Gr),je.compose(St,It,Gr),new Float32Array(je.elements)}function xo(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function yc(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,s)=>{r.children?.forEach(i=>{e[i]=s})}),e}function vo(t,e,r){let s=r.get(e);if(s!==void 0)return s;r.set(e,!1);let i=t?.[e],o=i?.mesh!==void 0;if(!o&&i?.children){for(let n of i.children)if(vo(t,n,r)){o=!0;break}}return r.set(e,o),o}function vc(t,e){let r=new Set(t),s;for(let i of t){let o=e[i];if(r.has(o))continue;let n=[];for(let a=o;a!==-1;a=e[a])n.push(a);if(s=s?s.filter(a=>n.includes(a)):n,!s.length)return-1}return s?.[0]??-1}function bc(t,e,r,s){let i=t;for(let o=t;o!==-1;o=e[o]){let n=r?.[o];(n?.mesh!==void 0&&n.skin!==void 0||s?.[o]?.isJoint)&&(i=e[o])}return i}function wc(t,e,r){let s=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!s.has(a);)s.add(a),a=r[a]}let i=new Map,o=n=>{if(i.has(n))return i.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return i.set(n,a),a};return Array.from(s).sort((n,a)=>o(n)-o(a))}var Tc={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function wo(t,e,r){t.textures&&t.textures.forEach((s,i)=>{let o=e[s.source],n={...Tc,...t.samplers?.[s.sampler]},a=o.source.style;a.addressModeU=bo(n.wrapS),a.addressModeV=bo(n.wrapT),a.magFilter=Cc(n.magFilter),a.minFilter=Dc(n.minFilter),o.source.autoGenerateMipmaps=!(o.source instanceof jt)&&Sc(n.minFilter),r.textures[i]=o,s.name&&(r.texture[s.name]=o)})}function bo(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function Cc(t){return t===9728?"nearest":"linear"}function Dc(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function Sc(t){return t!==9728&&t!==9729}async function dr(t,e=[],r=[]){let s={};go(t,s),_o(t,s),mo(t,s),$i(t,s);let i=new nr(s);return ji(t,e,i),yo(t,e,s),wo(t,r,i),await po(t,e,i),uo(t,i),i}function To(t){let e=new DataView(t),r=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(s<2)throw new Error(`Unsupported GLB version: ${s}`);let o,n=[],a=12;for(;a<i;){let c=e.getUint32(a,!0),h=e.getUint32(a+4,!0);if(a+=8,h===1313821514){let d=new TextDecoder().decode(new Uint8Array(t,a,c));o=JSON.parse(d)}else if(h===5130562){let d=t.slice(a,a+c);n.push(d)}a+=c}if(!o)throw new Error("GLB file contains no JSON chunk");return{json:o,buffers:n}}var Co;zt.register({clear:()=>{Co=void 0}});async function ur(t,e,r,s){let i=t.images??[],o=[],n=[],a=Array.from(await Pc(t,s),async([h,d])=>{let l=i[h];if(l.uri){let u=l.uri.startsWith("data:")?l.uri:e+l.uri;o.push(u),n[h]=await s.load({src:u,parser:d})}else if(l.bufferView!==void 0){let u=await Bc(l.bufferView,l.mimeType,t,await r);o.push(u);try{n[h]=await s.load({src:u,parser:d})}finally{URL.revokeObjectURL(u)}}}),c=(await Promise.allSettled([...a,r])).find(h=>h.status==="rejected");if(c)throw await s.unload(o),c.reason;return{textures:n,urls:o}}var Ic=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function Pc(t,e){let r=new Map,s=t.textures??[],i={KHR_texture_basisu:e.parsers.some(o=>o.id==="ktx2"),EXT_texture_avif:s.some(o=>o.extensions?.EXT_texture_avif)&&await(Co??=Rs.test()),EXT_texture_webp:!0};return s.forEach((o,n)=>{let a=o.extensions??{},c=Ic.find(({name:h})=>i[h]&&a[h]);if(c)o.source=a[c.name].source,r.set(o.source,c.parser);else if(o.source!==void 0)r.set(o.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function Bc(t,e,r,s){let i=r.bufferViews[t],o=s[i.buffer],n=new Blob([new Uint8Array(o,i.byteOffset||0,i.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var Do={extension:{type:ge.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return Kt(t,"model/gltf-binary")||ze(t,".glb")},async load(t,e,r){let s=await(await fetch(t)).arrayBuffer(),i=t.substring(0,t.lastIndexOf("/")+1),{json:o,buffers:n}=To(s);kc(o.buffers??[],n),await or(o,n);let a=await ur(o,i,n,r),c=await dr(o,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};function kc(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||W(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var So={extension:{type:ge.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return Kt(t,"model/gltf+json")||ze(t,".gltf")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=(s.buffers||[]).map(async h=>{if(h.uri){if(h.uri.startsWith("data:"))return await(await fetch(h.uri)).arrayBuffer();let d=i+h.uri;return await(await fetch(d)).arrayBuffer()}if(h.extensions?.EXT_meshopt_compression?.fallback===!0||h.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(o).then(async h=>(await or(s,h),h)),a=await ur(s,i,n,r),c=await dr(s,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};var Po=new Float32Array(1),Mc=new Uint32Array(Po.buffer);function Hr(t,e){if(!(t>0))return 0;Po[0]=Math.min(t,ii);let r=Mc[0],s=(r>>>23&255)-112;if(s<=0)return 0;let i=23-e;return(s<<e|r>>>i&(1<<e)-1)+(r>>>i-1&1)}function Rc(t,e,r,s){switch(t){case 0:s[0]=1,s[1]=-r,s[2]=-e;break;case 1:s[0]=-1,s[1]=-r,s[2]=e;break;case 2:s[0]=e,s[1]=1,s[2]=r;break;case 3:s[0]=e,s[1]=-1,s[2]=-r;break;case 4:s[0]=e,s[1]=-r,s[2]=1;break;default:s[0]=-e,s[1]=-r,s[2]=-1}}function Fc(t,e){let r=e>>1;for(let s=0;s<r;s++)for(let i=0;i<r;i++){let o=(s*2*e+i*2)*3,n=o+e*3,a=(s*r+i)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[o+c]+t[o+3+c]+t[n+c]+t[n+3+c])}}function Io(t,e){let r=new Uint32Array(e);for(let s=0;s<e;s++)r[s]=(Hr(t[s*3],6)|Hr(t[s*3+1],6)<<11|Hr(t[s*3+2],5)<<22)>>>0;return r}function Bo(t,e,r){let{width:s,height:i,data:o}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let g=0;g<6;g++){for(let x=0;x<e;x++){let T=(x+.5)/e*2-1;for(let y=0;y<e;y++){let v=(y+.5)/e*2-1;Rc(g,v,T,n);let D=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),b=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*s-.5,F=(.5-Math.asin(n[1]/D)/Math.PI)*i-.5,k=Math.floor(b),p=Math.max(0,Math.floor(F)),_=b-k,w=Math.min(1,Math.max(0,F-p)),S=(k%s+s)%s,B=(S+1)%s,P=Math.min(p,i-1)*s,R=Math.min(p+1,i-1)*s,M=(x*e+y)*3;for(let E=0;E<3;E++){let G=o[(P+S)*3+E]*(1-_)+o[(P+B)*3+E]*_,Z=o[(R+S)*3+E]*(1-_)+o[(R+B)*3+E]*_;a[M+E]=G*(1-w)+Z*w}}}let C=[Io(a,e*e)];for(let x=e;x>1;x>>=1)Fc(a,x),C.push(Io(a,(x>>1)**2));c.push(new jt({resource:C,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[h,d,l,u,m,f]=c;return Se.from({faces:{right:h,left:d,top:l,bottom:u,front:m,back:f},label:r,mipLevelCount:h.mipLevelCount})}var Ac=new TextDecoder("latin1");function ko(t){let e=new Uint8Array(t),r=0,s=()=>{let l=r;for(;r<e.length&&e[r]!==10;)r++;let u=Ac.decode(e.subarray(l,r));return r++,u};for(let l=s();l!=="";l=s())if(l.startsWith("FORMAT=")&&l!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${l.slice(7)}"; only 32-bit_rle_rgbe is read.`);let i=/^-Y (\d+) \+X (\d+)$/.exec(s().trim());if(!i)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let o=Number(i[1]),n=Number(i[2]),a=new Float32Array(n*o*3),c=new Uint8Array(n*4),h=n>=8&&n<32768,d=new Float64Array(256);for(let l=1;l<256;l++)d[l]=2**(l-136);for(let l=0;l<o;l++){if(h&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let f=0;for(;f<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let g=e[r++];if(g>128){g-=128;let C=e[r++];for(let x=0;x<g;x++)c[f++*4+m]=C}else for(let C=0;C<g;C++)c[f++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let u=l*n*3;for(let m=0;m<n;m++){let f=d[c[m*4+3]];a[u]=(c[m*4]+.5)*f,a[u+1]=(c[m*4+1]+.5)*f,a[u+2]=(c[m*4+2]+.5)*f,u+=3}}return{width:n,height:o,data:a}}function Ec(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var Mo={extension:{type:ge.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return ze(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let s=ko(await r.arrayBuffer()),i=e?.data?.faceSize??Ec(s.width);return Bo(s,i,qt.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var Ro=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:s}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=s.stride,this.offset=e*s.stride,this.fields=s.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let s=this._baseIndex+t;this._store.markDirtyRange(s,s+e-1)}destroy(){this._store=null}};var Fo=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,s=r.items;if(!(t>=0&&e>=0&&t+e<=s.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${s.length} slots).`);if(e===0)return;let i=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(i,i+e-1),r.storeBuffer.writesSpheres)for(let o=t,n=t+e;o<n;o++)r._writeSlotSphere(o)}destroy(){this._batch=null}};var Ao=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var Eo=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var mr=0;function Lo(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,s=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,s}var Lc={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},Oo=0,Vo=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++Oo;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)lt.prototype.unload.call(r);else Lo(t),mr++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new Ao;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let s=0;s<r.length;s++)this._capture(r[s],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)wt.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let s=t.captures,i=e.buffers;for(let n=0;n<i.length;n++){let a=this._capture(i[n],e,!0);a&&s.push(a)}if(!r)return;let o=r._textures;for(let n=0;n<o.length;n++){if(wt.has(o[n]))continue;let a=this._capture(o[n].source,null,!0);a&&s.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,s=!1;for(let o=this.bodyCount;o<this.count&&!s;o++){let n=this.commands[o];s=n!==t&&n.geometry===r&&n.captures.length>0}let i=s||r._captureTick===this.captureTick;for(let o=0;o<e.length;o++){let n=e[o];if(--n.tailOwners>0||n.generation===this.captureTick){if(!i&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==mr&&(t._lastTextureDirtyId=mr,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof Xt)return;let s=r?-1:this.captureTick,i=this._captures.get(t);return i===void 0?(i=new Eo(t,s,e),this._captures.set(t,i),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&i.generation!==s&&(i.generation=s,i.geometries&&(i.geometries.length=0)),e&&i.geometries&&!i.geometries.includes(e)&&i.geometries.push(e)),r&&i.tailOwners++,i}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),Lo(t)&&mr++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++Oo,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let s=e.drawCalls,{bindGroup:i}=r,o=Lc;for(let n=0;n<this.count;n++){let a=n*5,c=s[a+1];if(c===0||s[a]===0)continue;let h=this.commands[n];h.shader.groups[0]=h.globalBindGroup,h.shader.groups[1]=i,h.batchBindGroup&&(h.shader.groups[2]=h.batchBindGroup),o.geometry=h.geometry,o.shader=h.shader,o.state=h.state,o.topology=h.topology,o.size=s[a],o.instanceCount=c,o.start=s[a+2],o.baseVertex=s[a+3],o.firstInstance=s[a+4],t.draw(o)}o.geometry=null,o.shader=null,o.state=null}replay(t,e,r,s,i=0,o=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=s;for(let c=i;c<o;c++){let h=this.commands[c];if(h.dead){h.leftOut=!0;continue}h.shader.groups[0]=h.globalBindGroup,h.shader.groups[1]=a,h.batchBindGroup&&(h.shader.groups[2]=h.batchBindGroup),t.drawIndirect({geometry:h.geometry,shader:h.shader,state:h.state,topology:h.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var Oc=/^[A-Za-z][A-Za-z0-9_]*$/,No=["vec4<f32>","vec4<u32>","vec4<i32>"];function zo(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!Oc.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!No.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${No.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let s=Xs(r),i=new Uint32Array(s.size/4),o=new Float32Array(i.buffer),n={};for(let a of s.elements){let c=a.offset/4,{type:h,value:d}=t[a.name],l=h==="vec4<f32>"?o:i;n[a.name]=c;for(let u=0;u<4;u++)l[c+u]=d[u]}return{struct:r,offsets:n,stride:i.length,defaults:i,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var Vc=()=>{},Uo=class extends oi{layout;constructor(t,e,r){let s=zo(t),i=e+r;super({stride:s.stride,initialSize:i,indexKey:"_instanceStoreIndex",copier:Vc}),this.layout=s,this.allocateBlock({_instanceStoreIndex:-1},i);let{defaults:o,stride:n}=s,a=this.u32Data;for(let c=e;c<i;c++)a.set(o,c*n)}};var Go=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let s=this.count++;s>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[s]=e,this._sortKeys[s]=r,this._uidToLocal.set(t,s),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],s=--this.count;if(e!==s){let i=this.renderableIndices[s],o=this._sortKeys[s],n=this._getUidAtLocal(s);this.renderableIndices[e]=i,this._sortKeys[e]=o,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let s=this.renderableIndices[r];this._setChange(s,1),this._markPending(t,s)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let s=this.items,i=this._sortKeys,o=this.renderableIndices;for(let n=0;n<e;n++)i[n]=t(s[o[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,s=this.renderableIndices,i=this.indices,o=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];i[n]=s[a],o[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,s=this.indices,i=this._sortedKeys;for(let a=0;a<e;a++)i[a]=t(r[s[a]]);let o=e*32,n=0;for(let a=1;a<e;a++){let c=i[a];if(i[a-1]<=c)continue;let h=s[a],d=a-1;do i[d+1]=i[d],s[d+1]=s[d],d--;while(d>=0&&i[d]>c);if(i[d+1]=c,s[d+1]=h,n+=a-1-d,n>o)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let s=this._changes,i=this._localIndices,o=0;for(let f=0;f<this._pendingCount;f++){let g=this._uidToLocal.get(this._pending[f]);if(g===void 0)continue;let C=r[g];(s[C]&2)!==0&&(s[C]&=-3,i[o++]=g)}o>1&&i.subarray(0,o).sort((f,g)=>e[f]-e[g]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,h=this._mergeIndices,d=this._mergeKeys,l=0,u=0,m=0;for(;;){for(;l<c&&(s[n[l]]&1)!==0;)l++;if(l<c&&(u===o||a[l]<=e[i[u]]))h[m]=n[l],d[m++]=a[l++];else if(u<o){let f=i[u++];h[m]=r[f],d[m++]=e[f]}else break}return m!==t?!1:(this.indices=h,this._mergeIndices=n,this._sortedKeys=d,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,s=r[t];return(s&e)!==0?!1:(r[t]=s|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var qr=new Uint32Array(0),Wr=new Uint32Array(0),fr=-1,Ho=-2,Kr=64,Nc=60;function qo(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var Wo=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new Vo;drawData=new ci;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new Go(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new li(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<Nc))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,s=this.records,i=this.view.count,o=e+Kr;this._memberCounts.length<o&&(this._memberCounts=new Uint32Array(o*2),this._left=new Uint8Array(o*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(fr);for(let c=0;c<e;c++){let h=r[c*5+4],d=c+1<e?r[(c+1)*5+4]:i;n[c]=d-h;for(let l=h;l<d;l++){let u=s[l];u>=a.length&&(a=this._growRows(u+1)),a[u]=c}}this._recordCount=i,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(fr);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=fr,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let s=this.commandList;return r>=s.bodyCount?s.releaseTail(s.commands[r]):++this._deadCount*2>s.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,s=this._joining,i=this._rowCommand,o=this._firstEdited,n=0;for(let p=0;p<this._joiningCount;p++){let _=e[s[p]];if(!_||(_._lastRenderPass&r)===0)continue;let w=_._storeIndex;if(w>=i.length&&(i=this._growRows(w+1)),i[w]!==fr)continue;let S=_._passCache[r];if(!S)return!1;let B=this._find(_,S);if(B<0&&(B=this._record(_,S),B<0))return!1;this._memberCounts[B]++===0&&B<this.commandList.bodyCount&&this._deadCount--,i[w]=Ho-B,s[n++]=w,B<o&&(o=B)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,h=this._memberCounts,d=a.count;for(;a.count>c&&h[a.count-1]===0;)a.count--;let l=a.count;if(o===1/0)return!0;o>l&&(o=l);let u=t.count;qr.length<u&&(qr=new Uint32Array(Math.ceil(u*1.5))),Wr.length<l&&(Wr=new Uint32Array(l*2));let m=qr,f=Wr,g=this.records,C=this._recordCount,x=a.commands,T=this.drawData.drawCalls,y=this._left,v=T[o*5+4],D=v,b=!1;for(let p=o;p<l;p++){let _=x[p],w=h[p],S=T[p*5+4],B=p+1<d?T[(p+1)*5+4]:C;if(T[p*5+4]=D,T[p*5+1]=w,y[p]===0)for(let P=S;P<B;P++)m[D++]=g[P];else{y[p]=0;for(let P=S;P<B;P++){let R=g[P];i[R]>=0&&(m[D++]=R)}}f[p]=D,D=T[p*5+4]+w,_.leftOut&&w>0&&p<c&&(b=!0,_.leftOut=!1),_.dead=w===0}if(D!==u)return!1;for(let p=0;p<n;p++){let _=s[p],w=Ho-i[_];i[_]=w,m[f[w]++]=_}let F=m.subarray(v,u),k=this.glData;if(k.indexStaging){let p=k.indexTexture;p.ensureCapacity(u),g.length<p.data.length&&(k.indexStaging=new Uint32Array(p.data.length),k.indexStaging.set(g.subarray(0,v))),k.indexStaging.set(F,v),k.lastVisibilityDirtyId=-1}else{if(u>v){let p=this.gpuData.instanceBuffer,_=p.ensureSize(u);_!==g&&_.set(g.subarray(0,v)),_.set(F,v),p.upload(u,_!==g?0:v)}b&&this.gpuData.bundleDirtyId++}return this._recordCount=u,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,s=r.length-1,i=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let o=qo(e.batchKey,i)&s;;o=o+1&s){let n=r[o];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+Kr)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,s=this.commandList.commands[t],i=qo(s.batchKey,s.textureSetId)&r;for(;e[i]!==0;)i=i+1&r;e[i]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let s=this.commandList,i=s.commands[t];if(r.batchKey!==i.batchKey||t>=s.bodyCount&&this._memberCounts[t]===0)return!1;let o=e.geometry._geometryAtlasAllocation;if(i.geometry!==(o?o.atlas.geometry:e.geometry))return!1;if(o){let a=this.drawData.drawCalls;if(a[t*5]!==o.indexCount||a[t*5+2]!==o.firstIndex)return!1}let n=i.batchBindGroup;return n?i.merged?i.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,s=r.commands,i=r.bodyCount;for(;i<r.count&&this._memberCounts[i]>0;)i++;if(i===r.count){if(i-r.bodyCount===Kr)return-1;r.next(),this._memberCounts[i]=0,this.drawData.ensureCapacity(i+1)[i*5+4]=this._recordCount}let o=this.glData.indexStaging!==null,n=s[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,h=c?c.atlas.geometry:t.geometry,d=s[i];r.captureTail(d,h,n?a:null),d.geometry=h,d.shader=e.shader,d.globalBindGroup=s[0].globalBindGroup,d.batchBindGroup=n?o?a._getMergedBindGroup():a._getBindGroup():void 0,d.state=Os(e.batchKey,e.state),d.topology=e.topology,d.batchKey=e.batchKey,d.textureSetId=n?a._textureSetId:0,d.merged=n&&o,d.dead=!1,d.leftOut=!1;let l=this.drawData.drawCalls;return l[i*5]=c?c.indexCount:h.indexCount||h.indexBuffer.data.length,l[i*5+2]=c?c.firstIndex:0,l[i*5+3]=c&&!o?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(i),this._quietFrames=0,i}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var zc=new Float32Array(4),Ko=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new ee,e=this._batch.storeBuffer,r=e.boundingSpheres,s=this._storeIndex*4;if(!e.writesSpheres||r===null){let i=this.geometry;if(i===void 0)return t.makeEmpty();r=zc,s=0,ni(r,0,e.data,this._storeIndex*24,i,0)}return t.center.set(r[s],r[s+1],r[s+2]),t.radius=r[s+3],t}destroy(){this._batch=null}};var Uc=0,jo=new K,Gc={worldTransform:jo,_worldVisible:1},pr=class{uid=++Uc;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??Gc,this.storeBuffer=new ai;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,s={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(s,r);let i=[],o=new Uint32Array(r);for(let n=0;n<r;n++)i.push(new Ko(n,this._baseIndex+n,this)),o[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=i,this._dirtyIndices=o,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new Uo(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(jo)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,s=t.elements64,i=e*12;r[i]=s[0],r[i+1]=s[1],r[i+2]=s[2],r[i+3]=s[3],r[i+4]=s[4],r[i+5]=s[5],r[i+6]=s[6],r[i+7]=s[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,s=this.storeBuffer.fl64Data,i=e.elements64,o=r*12;s[o]=i[0],s[o+1]=i[1],s[o+2]=i[2],s[o+3]=i[3],s[o+4]=i[4],s[o+5]=i[5],s[o+6]=i[6],s[o+7]=i[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let s=this._baseIndex+t;e.writeBoundingSphere(s,e.data,s*24,r,0)}get matrices(){return this._matrices??=new Fo(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new Ro(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,s,i,o){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let u=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${u}`)}let{layout:c}=n,h=this._baseIndex+t,d=h*c.stride+a,l=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;l[d]=r,l[d+1]=s,l[d+2]=i,l[d+3]=o,n.markDirty(h)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let s=this._baseIndex+t;this.storeBuffer.u32Data[s*24+17]=e._materialIndex,this.storeBuffer.markDirty(s)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],s=e?1:0;r._worldVisible!==s&&(r._worldVisible=s,this.storeBuffer.writeVisibility(this._baseIndex+t,s),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],s=r._lastRenderPass,i=e&~s,o=s&~e,n=o;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=i;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new Wo({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,i|o&&(this._editsPending=!0),i&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let s=0;s<r.length;s++){let i=r[s];if(i===null)continue;let o=i._storeIndex,n=i.geometry;o<0||n===void 0||t.writeBoundingSphere(o,e,o*24,n,i._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var $o=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(Mr(e*12))}get buffer(){return this._buffer??=new Xt({data:this.data,usage:ye.STORAGE|ye.COPY_DST|ye.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new Bs({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=Rr(this.data.length);return this._textureSource=new Cs({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new Q({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&Ys(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=Mr(r);let s=new Float32Array(r);if(s.set(this.data),this.data=s,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:i,height:o}=Rr(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==i||this._textureSource.height!==o)&&this._textureSource.resize(i,o),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var Yo=.01,Xo=t=>t>0?t*t:0,Qo=t=>{let e=t>Yo?t:Yo,r=e*e;return r*r},Zo=(t,e,r)=>{let s=-r[8],i=-r[9],o=-r[10],n=1/Math.sqrt(s*s+i*i+o*o);t[e+8]=s*n,t[e+9]=i*n,t[e+10]=o*n},Hc=(t,e,r)=>{let s=t.worldTransform.elements;if(e[r]=s[12],e[r+1]=s[13],e[r+2]=s[14],qe(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,Zo(e,r,s);else if(t.type==="point"){e[r+3]=1;let i=t;e[r+7]=Xo(i.range),e[r+15]=Qo(i.radius)}else if(t.type==="spot"){e[r+3]=2;let i=t;e[r+7]=Xo(i.range),e[r+15]=Qo(i.radius),Zo(e,r,s);let o=i.coneAngle*Ot;e[r+11]=Math.cos(o),e[r+12]=Math.cos(o*(1-i.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=mi(t)},Jo=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Hc(t,this.data,this._count*16),this._count++}};var en={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function tn(t,e,r){let s,i=1/0;if(r.type===De.WEBGPU){let n=r.gpu.device.limits;s=n.maxColorAttachments,i=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;s=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>s)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${s}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let o=0;for(let n=0;n<e.length;n++){let a=en[e[n].format];a&&(o=Math.ceil(o/a[1])*a[1]+a[0])}if(o>i){let n=e.map((a,c)=>{let{label:h,format:d}=a;return`${h??`attachment ${c}`} (${d}, ${en[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${o} bytes per pixel for its colour textures, over WebGPU's limit of ${i}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var rn=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var sn=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new Ps(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var gr="depth24plus-stencil8",qc=new at,Wc={target:null,flipY:!1,frame:null},jr={},$r=[{texture:Q.EMPTY.source}],Yr={texture:Q.EMPTY.source},_r={target:null,viewport:new at,colorSource:null,depthSource:null};function Xr(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var on=class{_resources=[];_passes=[];_builder;_renderTargetCache=new sn;_defaultCacheKey={colors:[{texture:Q.EMPTY.source}],depth:{texture:Q.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&Ct(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:Ne.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){Vs(r);let s=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:s}),r.clearValue&&(this._clearValueById[s._id]=r.clearValue)}}this._builder=new rn(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&Ns(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},s={width:0,height:0,format:gr,label:"cameraTargetDepth"},i=o=>{let{frame:n,source:a}=t.renderTexture;return o.width=Math.max(1,Math.round(n.width*a.resolution)),o.height=Math.max(1,Math.round(n.height*a.resolution)),o};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,i(r))),depth:this._createTransient("depth",()=>(s.antialias=t.renderTexture.source.antialias,i(s))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,s=this._resources[(r?.color??this.sceneColor)._id],i=this._resources[(r?.depth??this.sceneDepth)._id],o=this._liveSource(s,e),n=this._liveSource(i,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==o||a.depthSource!==n){o&&($r[0].texture=o),n&&(Yr.texture=n),jr.colors=o?$r:void 0,jr.depth=n?Yr:void 0;let h=this._renderTargetCache.get(jr);$r[0].texture=Q.EMPTY.source,Yr.texture=Q.EMPTY.source,a===null?(a={target:h,viewport:new at,colorSource:o,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=h,a.colorSource=o,a.depthSource=n)}let c=(s.kind==="transient"?s.texture:null)??(i.kind==="transient"?i.texture:null);return c?Xr(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let s=Gt.getOptimalSize(t,e);r.x=t/s.width,r.y=e/s.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,s){let i=r.defaultTarget.colorTexture.source.resolution,o=t.width??r.viewport.width/i,n=t.height??r.viewport.height/i;return s.width=Math.max(1,Math.round(o*e)),s.height=Math.max(1,Math.round(n*e)),s}_describe(t,e){let r=t==="depth",s=e.scaleMode??(r?"nearest":void 0),i={width:0,height:0,format:gr,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return s&&(i.scaleMode=s),e.antialias&&(i.antialias=!0),o=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,o,i),i.format=e.format??(r?gr:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),i}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];i.dependsOn.length=0,i.isAnchored=i.record.hasSideEffect,i.attachments=null,i.colorHandles.length=0,i.depthHandle=null,i.sampleAccesses.length=0,i.lastSampleSourceUids.length=0,i.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let s=0;s<this._passes.length;s++){let i=this._passes[s],o=i.record.accesses,n=!1,a=!1;for(let h=0;h<o.length;h++){let d=o[h],l=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let u=t[l]??(t[l]=[]),m=u[u.length-1];m&&m!==i&&!i.dependsOn.includes(m)&&i.dependsOn.push(m),u.push(i),(this._resources[l].kind==="imported"||this._cameraTargetColors.has(l))&&(i.isAnchored=!0)}else{for(let m=0;m<o.length;m++){let f=o[m];if(m!==h&&(f.mode==="write_attachment"||f.mode==="produce")&&f.handle._id===l)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${l}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let u=t[l];if(u)for(let m=0;m<u.length;m++){let f=u[m];f!==i&&!i.dependsOn.includes(f)&&i.dependsOn.push(f)}d.mode==="sample"&&(i.sampleAccesses.push(d),i.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[l].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?i.colorHandles.push(d.handle):i.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,i.depthHandle=d.handle,a=!0;else continue;this._resources[l].kind==="transient"&&(e[l]??=i)}if(!n)continue;let c={};if(i.colorHandles.length>0){let h=[];for(let d=0;d<i.colorHandles.length;d++)h.push({texture:Q.EMPTY.source});c.colors=h}i.depthHandle!==null&&(c.depth={texture:Q.EMPTY.source},a&&(c.depthReadOnly=!0)),i.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];for(let o=0;o<i.sampleAccesses.length;o++){let n=i.sampleAccesses[o],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let f=this._passes[m];(f.pass.condition?.(t)??!0)&&(f.candidateTick=e,r.push(f))}if(r.length===0)return;let s=this._resolveStack;s.length=0;for(let m=0;m<r.length;m++){let f=r[m];f.isAnchored&&(f.neededTick=e,s.push(f))}for(;s.length>0;){let m=s.pop().dependsOn;for(let f=0;f<m.length;f++){let g=m[f];g.candidateTick!==e||g.neededTick===e||(g.neededTick=e,s.push(g))}}for(let m=0;m<this._passes.length;m++){let f=this._passes[m];f.neededTick===e&&this._activePasses.push(f)}let i=this._activePasses.length;for(;this._acquireAt.length<i;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<i;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let o=this._resources.length;this._firstUseByResId.length<o&&(this._firstUseByResId=new Int32Array(o),this._lastUseByResId=new Int32Array(o),this._firstWriterByResId=new Int32Array(o),this._lastWriterByResId=new Int32Array(o),this._lastWrittenHandleByResId.length=o,this._depthResolvedAtByResId=new Int32Array(o));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,h=this._lastWriterByResId,d=this._lastWrittenHandleByResId,l=this._depthResolvedAtByResId;n.fill(-1,0,o),a.fill(-1,0,o),c.fill(-1,0,o),h.fill(-1,0,o),l.fill(-1,0,o);for(let m=0;m<i;m++){let f=this._activePasses[m].record.accesses;for(let g=0;g<f.length;g++){let C=f[g],x=C.handle._id,T=this._resources[x];if(T.kind==="transient"&&(n[x]===-1&&(n[x]=m),a[x]=m),C.mode==="write_attachment"||C.mode==="produce")c[x]===-1&&(c[x]=m),h[x]=m,T.type==="color"&&(d[x]=C.handle);else if(C.mode==="sample"&&C.handle._kind==="depth"&&T.kind==="transient"&&h[x]!==-1&&T.describe(t).antialias){let y=h[x],v=this._depthResolveByResId[x]._id;l[x]!==y&&(l[x]=y,this._activePasses[y].depthResolves.push(C.handle),n[v]===-1&&(n[v]=y)),a[v]=m}else C.mode==="sample"&&C.handle._kind==="color"&&T.kind==="transient"&&h[x]!==-1&&!this._activePasses[h[x]].resolvesColor&&T.describe(t).antialias&&(this._activePasses[h[x]].resolvesColor=!0)}}for(let m=0;m<o;m++){let f=n[m];f!==-1&&(this._acquireAt[f].push(m),this._releaseAt[a[m]].push(m));let g=h[m];g!==-1&&this._resources[m].type==="color"&&this._activePasses[g].finishedColors.push(d[m])}let u=this._camerasSeen;u.clear();for(let m=i-1;m>=0;m--){let f=this._activePasses[m],g=f.pass.camera;if(!g?.renderTexture||u.has(g))continue;let C=this._cameraTarget(g);h[C.color._id]===m&&(u.add(g),f.copyCameras.push(g),f.finishedColors.push(C.texture))}}prepareCameras(t){Fr(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(pi(r,t),Fr(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,s=this._savedBind=e.renderTarget.getBindState(this._savedBind),i=s.target,o=!!s.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,o),c=a!==(e.type===De.WEBGL);t.defaultFrontFaceInverted=a;for(let h=0;h<this._activePasses.length;h++)this._activePasses[h].pass.prepare?.(t);for(let h=0;h<this._activePasses.length;h++){let d=this._activePasses[h],{pass:l}=d,u=this._acquireAt[h];for(let p=0;p<u.length;p++){let _=this._resources[u[p]],w=_.describe(t),S=Gt.getOptimalTexture(w);w.label&&(S.source.label=w.label),_.texture=S}let{target:m,flipY:f,frame:g}=this._resolveTarget(d,h,t,c,o);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=i,n.clear=Ne.NONE,n.frame=rt(t.view3d.camera).frame,n.flipY=o,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let p=this._resolveClear(d,h);if(n.target=m,n.clear=p,n.frame=g??void 0,n.flipY=f,e.renderTarget.bind(n),(p&Ne.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,g){let _=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=Xr(g,_,qc)}}let C=d.sampleAccesses,x=d.lastSampleSourceUids;for(let p=0;p<C.length;p++){let _=C[p],w=_.binding,S=_.handle;S._kind==="depth"&&this._depthResolvedAtByResId[S._id]!==-1&&(S=this._depthResolveByResId[S._id]);let B=this._bindResource(S,t);w.group.setResource(B,w.slot),w.styleSlot!==void 0&&w.group.setResource(B.style,w.styleSlot);let P=B,R=P?.source?.uid??P?.uid??-1;if(R!==x[p]&&(x[p]=R,e.type===De.WEBGPU&&l.bit!==void 0)){let M=t.view3d._meshBatches;for(let E=0;E<M.length;E++){let G=M[E].drawLists[l.bit];G&&G.gpuData.bundleDirtyId++}}}let T=m!==null&&l.camera&&l.camera!==t.view3d.camera?l.camera:null,y=T&&fi(T,t,t.activeViewport,this.resolution);if(T===null)l.render(t);else if(y){let p=t.activeViewport;r.setViewport(y),t.activeViewport=y,l.render(t),t.activeViewport=p,r.setViewport(p)}let v=d.depthResolves;for(let p=0;p<v.length;p++)this._resolveDepth(d,v[p],m,r,t);let D=v.length>0;!D&&d.resolvesColor&&(r.resolveColor(),D=!0);let b=d.copyCameras;for(let p=0;p<b.length;p++){let _=b[p],w=_.renderTexture,S=this._drawTarget(_,t),B=w.source.format;this._cameraTargetFormat(_)===B?r.copyColor(S,w,t):(!D&&S.target.colorTexture.source.antialias&&(r.resolveColor(),D=!0),r.outputColor(S,w,t,Ct(B)?null:t.view3d.toneMapping))}let F=d.finishedColors;for(let p=0;p<F.length;p++){let _=F[p],w=this.getTexture(_,t).source;!D&&w.antialias&&this._resources[_._id].kind==="transient"&&!this._cameraTargetColors.has(_._id)&&(r.resolveColor(),D=!0),w.autoGenerateMipmaps&&r.generateMips(_,t)}let k=this._releaseAt[h];for(let p=0;p<k.length;p++){let _=this._resources[k[p]];Gt.returnTexture(_.texture),_.texture=null}}e.renderTarget.bind(s),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let s=this._resources[t._id];return s.cachedDepthViewSource!==r&&(s.cachedDepthView?.destroy(),s.cachedDepthView=new ks(r,{aspect:"depth-only"}),s.cachedDepthViewSource=r),s.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let s=r.getter(e);if(s instanceof Q)return s;let i=s.source;return(!r.cachedTexture||r.cachedTexture.source!==i)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new Q({source:i})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let s=this._passes[r];if(s.colorHandles.length<2)continue;let i=[];for(let o=0;o<s.colorHandles.length;o++){let n=this._resources[s.colorHandles[o]._id];i.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}tn(s.pass.name,i,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],s={width:0,height:0,format:gr,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",i=>{let o=r.describe(i);return s.width=o.width,s.height=o.height,s.format=o.format,s.label??=`${o.label??"depthTransient"}Resolve`,s})}_resolveDepth(t,e,r,s,i){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:o,source:n}=this.getTexture(e,i),a=this.getTexture(this._depthResolveByResId[e._id],i);_r.target=r,Xr(o,n.resolution,_r.viewport),s.copyDepth(_r,a,i),_r.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,s,i){let o=Wc,n=t.attachments;if(n===null)return o.target=null,o.flipY=i,o.frame=null,o;let a=t.colorHandles,c=!1,h=null,d=i;if(n.colors)for(let l=0;l<a.length;l++){let u=a[l]._id,m=this._resources[u],f=this._attachmentSource(m,r);h===null&&m.kind==="transient"&&(h=m.texture.frame,d=this._cameraTargetColors.has(u)?i:s),n.colors[l].texture!==f&&(n.colors[l].texture=f,c=!0)}if(t.depthHandle!==null){let l=this._resources[t.depthHandle._id],u=this._attachmentSource(l,r);h===null&&l.kind==="transient"&&(h=l.texture.frame,d=s),n.depth.texture!==u&&(n.depth.texture=u,c=!0)}return o.flipY=d,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),o.target=t.cachedTarget,n.colors&&o.target!==r.defaultTarget&&this._setColorAttachments(o.target,t,e),o.frame=h,o}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:s,source:i}=this.getTexture(t,e),o=.5/i.pixelWidth,n=.5/i.pixelHeight;r[0]=o,r[1]=n,r[2]=s.width/i.pixelWidth-o,r[3]=s.height/i.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,s=this._defaultCacheKey;s.colors[0].texture===e&&s.depth.texture===r||(s.colors[0].texture=e,s.depth.texture=r,this._renderTargetCache.addToCache(s,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let s=t.colorAttachments,i=s.length>1;for(let o=0;o<s.length;o++){let n=s[o],a=e.colorHandles[o]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),i){let h=this._effectiveLoadOp(a,r);n.loadOp!==h&&(n.loadOp=h)}}}_resolveClear(t,e){let r=t.record.accesses,s=!1,i=!1;for(let o=0;o<r.length;o++){let n=r[o];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?s=!0:n.handle._kind==="depth"&&(i=!0))}return s&&i?Ne.ALL:s?Ne.COLOR:i?Ne.DEPTH:Ne.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,s=e.uid,i=r?r.uid:-1,o=this._lastColorUid!==-1&&s!==this._lastColorUid,n=this._lastDepthUid!==-1&&i!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(o||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=Q.EMPTY.source,this._defaultCacheKey.depth.texture=Q.EMPTY.source),this._lastColorUid=s,this._lastDepthUid=i,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let s=e[r];if(this._resources[s.handle._id].kind!=="transient")continue;let i=s.binding,o=s.handle._kind==="depth"?Yt:Q.EMPTY.source;i.group.setResource(o,i.slot),i.styleSlot!==void 0&&i.group.setResource(Q.EMPTY.source.style,i.styleSlot)}}}};var nn={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},Qr={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},an=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,cn={vertex:an,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},ln={vertex:an,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function hn(){let e=[],r=s=>{let i=[0,1,2,0,2,3];for(let o=0;o<i.length;o++){let n=s[i[o]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new lt({attributes:{aPosition:e}})}function dn(){let t=new Wt;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var un=`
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
`,Kc={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${un}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:cn},jc={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${un}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:ln},mn=class extends de{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:V.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=hn(),this._state=dn(),this._cubeBindGroup=new ct({uCube:Tt.source,uCubeSampler:Tt.source.style}),this._gradientUniforms=new Ve({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new ct({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let s,i,o,n=null;r instanceof Se?(s=nn,n=ti(!Ct(r.source.format)),i=Kc,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),o=this._cubeBindGroup):(s=Qr,i=jc,typeof r=="number"?(qe(this._skyColor,0,_e.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):gi(r,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==s||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[s];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,i),this._cachedToneBit=a,this._cachedBackgroundBit=s,this._cachedDecodeBit=n,s===Qr&&(this._cubeBindGroup.setResource(Tt.source,"uCube"),this._cubeBindGroup.setResource(Tt.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=rt(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var $e=class extends de{_forward;cullResults=new _i;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&V.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let s=e[r].drawLists[this.bit];if(s&&s.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var fn=class extends $e{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:V.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var pn=class extends de{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:V.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var gn=class extends de{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:V.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===De.WEBGL&&!r.backBuffer.useBackBuffer&&Ie(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var _n=class extends de{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:V.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var xn=class extends $e{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:V.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var yn=class extends $e{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:V.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var vn=class extends $e{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:V.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var bn={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var Zr={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var wn={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var Tn={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var Cn={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Dn={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Sn=24;function $c(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let s=t.splits;e[r+20]=s?.[0]??1e30,e[r+21]=s?.[1]??1e30,e[r+22]=s?.[2]??1e30,e[r+23]=s?.[3]??1e30}var In=class{data=new Float32Array(ui*Sn);_count=0;get count(){return this._count}reset(){this._count=0}add(t){$c(t,this.data,this._count*Sn),this._count++}};var Yc=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function Pn(t,e){return e==="rgba8unorm"&&t.type===De.WEBGL?!1:Yc.has(e)}var it=class Bn{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new N,this.direction=r!==void 0?r:new N(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new Bn().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new N,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new N;let s=e.x-this.origin.x,i=e.y-this.origin.y,o=e.z-this.origin.z,n=s*this.direction.x+i*this.direction.y+o*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,s=e.y-this.origin.y,i=e.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z;if(o<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*o,a=this.origin.y+this.direction.y*o,c=this.origin.z+this.direction.z*o,h=n-e.x,d=a-e.y,l=c-e.z;return h*h+d*d+l*l}intersectSphere(e,r){let s=this.intersectSphereT(e);return s===-1?null:this.at(s,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,s=e.center.y-this.origin.y,i=e.center.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z,n=r*r+s*s+i*i-o*o,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),h=o-c,d=o+c;return d<0?-1:h<0?d:h}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let s=e.normal.dot(this.direction);if(s===0)return e.distanceToPoint(this.origin)===0?(r||=new N,r.copyFrom(this.origin)):null;let i=-e.distanceToPoint(this.origin)/s;return i<0?null:this.at(i,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let s=this.intersectBoxT(e);return s===-1?null:this.at(s,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,s=1/this.direction.y,i=1/this.direction.z,o=this.origin,n,a,c,h,d,l;return r>=0?(n=(e.min.x-o.x)*r,a=(e.max.x-o.x)*r):(n=(e.max.x-o.x)*r,a=(e.min.x-o.x)*r),s>=0?(c=(e.min.y-o.y)*s,h=(e.max.y-o.y)*s):(c=(e.max.y-o.y)*s,h=(e.min.y-o.y)*s),n>h||c>a||((c>n||Number.isNaN(n))&&(n=c),(h<a||Number.isNaN(a))&&(a=h),i>=0?(d=(e.min.z-o.z)*i,l=(e.max.z-o.z)*i):(d=(e.max.z-o.z)*i,l=(e.min.z-o.z)*i),n>l||d>a)||((d>n||Number.isNaN(n))&&(n=d),(l<a||Number.isNaN(a))&&(a=l),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var mt=class kn{x=0;y=0;static get shared(){return Jr.x=0,Jr.y=0,Jr}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new kn(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,s=this){return s.x=this.x+e.x*r,s.y=this.y+e.y*r,s}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,s=this){return s.x=Ir(this.x,e.x,r.x),s.y=Ir(this.y,e.y,r.y),s}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let s=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*s,r.y=this.y*s,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,s=this.y-e.y;return Math.sqrt(r*r+s*s)}distanceToSquared(e){let r=this.x-e.x,s=this.y-e.y;return r*r+s*s}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let s=this.x,i=this.y,o=e.elements;return r.x=o[0]*s+o[3]*i+o[6],r.y=o[1]*s+o[4]*i+o[7],r}rotate(e,r=this){let s=Math.cos(e),i=Math.sin(e),o=this.x,n=this.y;return r.x=o*s-n*i,r.y=o*i+n*s,r}rotateAround(e,r,s=this){let i=Math.cos(r),o=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return s.x=n*i-a*o+e.x,s.y=n*o+a*i+e.y,s}},Jr=new mt;function Mn(){return{point:new N,normal:new N,uv:new mt,distance:-1,triangleIndex:-1}}function ft(){return{target:null,point:new N,localPoint:new N,normal:new N,uv:new mt,distance:-1,triangleIndex:-1}}function Rn(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Fn(t,e,r,s=1/0){if(e.topology!=="triangle-list")return-1;let i=e.bounds3D,o=t.intersectBoxT(i);if(o===-1||o>=s&&!i.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,h=c?c.data:null,d=h?h.length/3:a.length/9,l=t.origin.x,u=t.origin.y,m=t.origin.z,f=t.direction.x,g=t.direction.y,C=t.direction.z,x=s,T=-1,y=0,v=0,D=0,b=0,F=0;for(let _=0;_<d;_++){let w=h?h[_*3]:_*3,S=h?h[_*3+1]:_*3+1,B=h?h[_*3+2]:_*3+2,P=a[w*3],R=a[w*3+1],M=a[w*3+2],E=a[S*3],G=a[S*3+1],Z=a[S*3+2],ae=a[B*3],yt=a[B*3+1],Je=a[B*3+2],me=E-P,O=G-R,J=Z-M,fe=ae-P,pe=yt-R,ce=Je-M,I=g*ce-C*pe,A=C*fe-f*ce,L=f*pe-g*fe,z=me*I+O*A+J*L;if(z>-1e-7&&z<1e-7)continue;let Y=1/z,j=l-P,q=u-R,U=m-M,le=Y*(j*I+q*A+U*L);if(le<0||le>1)continue;let he=q*J-U*O,xe=U*me-j*J,Ce=j*O-q*me,oe=Y*(f*he+g*xe+C*Ce);if(oe<0||le+oe>1)continue;let Oe=Y*(fe*he+pe*xe+ce*Ce);Oe<1e-7||Oe>=x||(x=Oe,T=_,y=le,v=oe,D=O*ce-J*pe,b=J*fe-me*ce,F=me*pe-O*fe)}if(T<0)return-1;let k=Math.sqrt(D*D+b*b+F*F);k>0?r.normal.set(D/k,b/k,F/k):r.normal.set(0,0,0),r.point.set(l+f*x,u+g*x,m+C*x),r.distance=x,r.triangleIndex=T;let p=e.attributes.aUV?.buffer.data;if(p instanceof Float32Array&&h){let _=h[T*3],w=h[T*3+1],S=h[T*3+2],B=1-y-v;r.uv.x=p[_*2]*B+p[w*2]*y+p[S*2]*v,r.uv.y=p[_*2+1]*B+p[w*2+1]*y+p[S*2+1]*v}else if(p instanceof Float32Array){let _=T*3,w=T*3+1,S=T*3+2,B=1-y-v;r.uv.x=p[_*2]*B+p[w*2]*y+p[S*2]*v,r.uv.y=p[_*2+1]*B+p[w*2+1]*y+p[S*2+1]*v}else r.uv.x=y,r.uv.y=v;return x}function An(t){if(t instanceof ee){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof ie||t instanceof X){let{min:e,max:r}=t instanceof X?t.bounds3D:t,s=Math.max(e.x*e.x,r.x*r.x),i=Math.max(e.y*e.y,r.y*r.y),o=Math.max(e.z*e.z,r.z*r.z);return s+i+o}return t.boundingRadiusSq}function En(t,e,r,s=1/0){if(e instanceof ie){let i=t.intersectBoxT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}if(e instanceof ee){let i=t.intersectSphereT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}return e instanceof X?Fn(t,e,r,s):e.raycast(t,r)}var ot={};function Re(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:ot,hit:ft(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,Ln)),r}var Ln={hit3D:{configurable:!0,get(){let t=Re(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=Re(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=Re(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(Is.prototype,Ln);var Nn=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],On=200,Xc=6e4,zn=Object.create(null);for(let t of[...Nn,"mouseover","mouseout","wheel"])t.endsWith("outside")||(zn[t]={onKey:"on"+t,captureKey:t+"capture"});function ue(t,e,r){let s=t,i=t._events[e];if(i)if("fn"in i)i.once&&s.removeListener(e,i.fn,void 0,!0),i.fn.call(i.context,r);else for(let o=0,n=i.length;o<n&&!r.propagationImmediatelyStopped;o++)i[o].once&&s.removeListener(e,i[o].fn,void 0,!0),i[o].fn.call(i[o].context,r)}var Qc=0,Zc=1,Vn=2,es=3;function be(t,e){return t[e]}var rs=!1;zt.register({clear:()=>{rs=!1}});function ts(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var Un=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=ot;_movePick3D=null;_cursorFallback;_lastHit=ft();_raycastHit=ft();_scratchWorldRay=new it;_scratchGlobal=new mt;_scratchLocalRay=new it;_scratchNormalMatrix=new K;_scratchWorldPoint=new N;_scratchCenter=new N;_scratchHit=Mn();_scratchClipRay=new it;_scratchClipPoint=new N;constructor(t){this._view=t,t.eventMode="static";for(let e of Nn)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=ot,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!rs&&Ht.defaultEventMode!==void 0&&(rs=!0,Ht.defaultEventMode!=="passive"&&W(`The renderer eventMode default ('${Ht.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,s=r.width,i=r.height,o=(t+r.anchor.x*s)/s,n=(e+r.anchor.y*i)/i;return o>=0&&o<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,s=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(s.x,s.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let i=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,i)?(e||(this._raycastHit=ft()),i):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let s=this._interactiveList,i=s.pop();i!==t&&(s[r]=i,i._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,s=t.origin.x,i=t.origin.y,o=t.origin.z,n=this._clipVolumeCount>0?++Qc:0,a=1/0,c=null,h=null,d=!1;for(let l=0;l<r.length;l++){let u=r[l],m=u._hitVolumeResolved??u._getDefaultHitVolume();if(!m||u._worldVisible===0)continue;let f=u.worldTransform.elements;this._scratchCenter.set(f[12],f[13],f[14]);let g=An(m)*u._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>g||n!==0&&!this._passesClipPrefilter(u,t,n))continue;let C=this._toLocalRay(t,u._getInverseWorldTransform());if(En(this._scratchLocalRay,m,this._scratchHit,a*C)<0)continue;this._scratchHit.point.applyAffineMatrix4(u.worldTransform,this._scratchWorldPoint);let x=this._scratchWorldPoint.x-s,T=this._scratchWorldPoint.y-i,y=this._scratchWorldPoint.z-o,v=Math.sqrt(x*x+T*T+y*y);if(v>=a)continue;let D=this._resolvePickTarget(u,this._scratchWorldPoint);D&&(a=v,c=D,h=u,d=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(d?(h._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let s=t.direction,i=e.elements,o=i[0]*s.x+i[4]*s.y+i[8]*s.z,n=i[1]*s.x+i[5]*s.y+i[9]*s.z,a=i[2]*s.x+i[6]*s.y+i[10]*s.z,c=Math.sqrt(o*o+n*n+a*a)||1,h=1/c;return r.direction.x=o*h,r.direction.y=n*h,r.direction.z=a*h,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,s=t.isInteractive()?t:null,i=t.parent;for(;i;){if(!i._interactiveChildren||i._eventMode==="none"||r&&i._hitVolumeInput!==null&&!this._clipContains(i,e))return null;s===null&&i.isInteractive()&&(s=i),i=i.parent}return s}_passesClipPrefilter(t,e,r){let s=t.parent;for(;s;){let i=s._hitVolumeInput!==null?s._hitVolumeResolved:null;if(i!==null){if(s._clipRayStamp!==r){s._clipRayStamp=r;let o=e.applyMatrix4(s._getInverseWorldTransform(),this._scratchClipRay);i instanceof ie?s._clipRayHit=o.intersectBoxT(i)!==-1:i instanceof ee?s._clipRayHit=o.intersectSphereT(i)!==-1:i instanceof X?s._clipRayHit=o.intersectBoxT(i.bounds3D)!==-1:s._clipRayHit=!0}if(!s._clipRayHit)return!1}s=s.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let s=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof ie||r instanceof ee?r.containsPoint(s):r instanceof X?r.bounds3D.containsPoint(s):r.containsPoint===void 0||r.containsPoint(s)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),s=!1;if(r){r.lastEventTime=e.timeStamp;let i=r.overPath?ts(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,i,null),i){let o=e.pointerType==="mouse"||e.pointerType==="pen";s=this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._emitEnterLeaveWalk(e,i,null,!1,o)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,s&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let o=this._emit3DChain(e,"pointerover",r);i&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,i),s.overPath&&this._releasePath(s.overPath),s.overPath=this._capturePath(r),o&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.button??0,o=s.pressPathByButton[i];o?this._releasePath(o):s.heldPressCount++,s.pressPathByButton[i]=r?this._capturePath(r):this._acquirePath(),s.clickToken=ot,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let s=this._pointerRecords.get(e.pointerId);if(!s&&r&&(s=this._getPointerRecord(e.pointerId,e.timeStamp)),s){s.lastEventTime=e.timeStamp;let i=s.overPath?ts(s.overPath):null;if(i!==r){let o=e.pointerType==="mouse"||e.pointerType==="pen";i&&(this._writeFields(e,i,r),this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._isInChain(i,r)||this._emitEnterLeaveWalk(e,i,r,!1,o)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),o&&this._emit3DChain(e,"mouseover",r),(!i||!this._isInChain(r,i))&&this._emitEnterLeaveWalk(e,r,i,!0,o)),s.overPath&&this._releasePath(s.overPath),s.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,s=r?this._capturePath(r):null,i=!1;this._writeFields(e,r,r),r&&(i=this._emit3DChain(e,t,r,s)),this._reconcileRelease(e,s,!0),s&&this._releasePath(s),i&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let s=r.clickTarget3D;if(this._writeFields(e,s,this._currentPick3D),!s)return;let i=e.detail;e.detail=r.clickDetail;let o;try{o=this._emit3DChain(e,t,s)}finally{e.detail=i}o&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let s=this._pointerRecords.get(t.pointerId);s&&(s.lastEventTime=t.timeStamp);let i=t.button??0,o=s?s.pressPathByButton[i]:null;if(!s||!o)return;let n=ts(o);s.pressPathByButton[i]=null,s.heldPressCount--,this._releasePath(o);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(s.clickTarget3D=a,s.clickDetail=a?this._countClick(t.pointerId,i,a):0,s.clickToken=t.nativeEvent):s.heldPressCount===0&&this._freePointerRecord(t.pointerId,s)}_emitUpOutsideWalk(t,e,r){let s=t.pointerType,i=null,o="";s==="touch"?(i="touchendoutside",o="ontouchendoutside"):(s==="mouse"||s==="pen")&&(i=t.button===2?"rightupoutside":"mouseupoutside",o=t.button===2?"onrightupoutside":"onmouseupoutside");let n=Re(t),a=t,c=a.type,h=t.target,d=t.currentTarget,l=n.target,u=n.currentTarget,m=t.path,f=t.eventPhase,g=t.propagationStopped,C=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=es,t.target=e,n.target=e;let x=e;try{for(;x&&(r===null||!r.includes(x));)x.isInteractive()&&(t.currentTarget=x,n.currentTarget=x,a.type="pointerupoutside",be(x,"onpointerupoutside")?.call(x,t),ue(x,"pointerupoutside",t),i&&(a.type=i,be(x,o)?.call(x,t),ue(x,i,t))),x=x.parent}finally{a.type=c,t.target=h,t.currentTarget=d,n.target=l,n.currentTarget=u,t.path=m,t.eventPhase=f,t.propagationStopped=g,t.propagationImmediatelyStopped=C}return x}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let s=performance.now(),i=this._clickHistories.get(t);i||(this._sweepClickHistories(s),i=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,i)),i.lastClickTime=s;let o=i.byButton[e];return o||(o=i.byButton[e]={clickCount:0,target:null,timeStamp:0}),o.target===r&&s-o.timeStamp<On?o.clickCount++:o.clickCount=1,o.target=r,o.timeStamp=s,o.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=On){let s=r.byButton;for(let i=0;i<s.length;i++){let o=s[i];o&&(o.clickCount=0,o.target=null,o.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:ot},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=Xc&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let s=0;s<r.length;s++){let i=r[s];i&&(this._releasePath(i),r[s]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=ot,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let s=Re(t);r!==null&&Rn(this._lastHit,s.hit),s.hasHit=r!==null,s.target=e,s.token=t.nativeEvent}_emit3DChain(t,e,r,s){let i=Re(t),o=t,n=o.type,a=t.target,c=t.currentTarget,h=i.currentTarget,d=t.path,l=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,o.type=e,t.target=r;let{onKey:f,captureKey:g}=zn[e],C=s==null,x=s??this._capturePath(r);t.path=x;let T=!1;try{t.eventPhase=Zc;for(let y=0,v=x.length-1;y<v;y++){let D=x[y];if(D.isInteractive()&&(t.currentTarget=D,i.currentTarget=D,be(D,f)?.call(D,t),ue(D,g,t),t.propagationStopped||t.propagationImmediatelyStopped)){T=!0;break}}if(!T&&r.isInteractive()&&(t.eventPhase=Vn,t.currentTarget=r,i.currentTarget=r,be(r,f)?.call(r,t),ue(r,g,t),ue(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(T=!0)),!T){t.eventPhase=es;for(let y=x.length-2;y>=0;y--){let v=x[y];if(v.isInteractive()&&(t.currentTarget=v,i.currentTarget=v,be(v,f)?.call(v,t),ue(v,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){T=!0;break}}}}finally{C&&this._releasePath(x),o.type=n,t.target=a,t.currentTarget=c,i.currentTarget=h,t.path=d,t.eventPhase=l,t.propagationStopped=u,t.propagationImmediatelyStopped=m}return T}_emitEnterLeaveWalk(t,e,r,s,i){let o=s?"pointerenter":"pointerleave",n=s?"pointerentercapture":"pointerleavecapture",a=s?"onpointerenter":"onpointerleave",c=s?"mouseenter":"mouseleave",h=s?"mouseentercapture":"mouseleavecapture",d=s?"onmouseenter":"onmouseleave",l=Re(t),u=t,m=u.type,f=t.target,g=t.currentTarget,C=t.path,x=t.eventPhase,T=t.propagationStopped,y=t.propagationImmediatelyStopped,v=l.target,D=l.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Vn;let b=e;try{for(;b&&(s?b!==r:!this._isInChain(b,r));)b.isInteractive()&&(l.target=b,l.currentTarget=b,t.target=b,t.currentTarget=b,u.type=o,be(b,a)?.call(b,t),ue(b,n,t),ue(b,o,t),i&&(u.type=c,be(b,d)?.call(b,t),ue(b,h,t),ue(b,c,t))),b=b.parent}finally{l.target=v,l.currentTarget=D,u.type=m,t.target=f,t.currentTarget=g,t.path=C,t.eventPhase=x,t.propagationStopped=T,t.propagationImmediatelyStopped=y}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let s=Re(t),i=t.pointerType,o=null,n="";i==="touch"?(o="globaltouchmove",n="onglobaltouchmove"):(i==="mouse"||i==="pen")&&(o="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,h=t.currentTarget,d=s.currentTarget,l=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=es;try{for(let f=0;f<e.length;f++){let g=e[f],C=g._events;C.globalpointermove===void 0&&!g.onglobalpointermove&&(o===null||C[o]===void 0&&!be(g,n))||g.isInteractive()&&g._worldVisible!==0&&this._resolvePickTarget(g)&&(t.currentTarget=g,s.currentTarget=g,a.type="globalpointermove",be(g,"onglobalpointermove")?.call(g,t),ue(g,"globalpointermove",t),o&&(a.type=o,be(g,n)?.call(g,t),ue(g,o,t)))}}finally{a.type=c,t.currentTarget=h,s.currentTarget=d,t.eventPhase=l,t.propagationStopped=u,t.propagationImmediatelyStopped=m}}};function pt(t){let e=!1,r=t.parent;for(;r;){let s=r._eventMode;if(s==="none"||!r._interactiveChildren)return 0;(s==="static"||s==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function ss(t,e,r){let s=t.children;for(let i=0;i<s.length;i++){let o=s[i],n=o._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&o._hasPickVolume())&&e._addInteractive(o),o._interactiveChildren&&ss(o,e,r||a)}}function is(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i._pickIndex!==-1&&e._removeInteractive(i),i._eventMode!=="none"&&i._interactiveChildren&&is(i,e)}}function Gn(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._hasPickVolume()&&e._addInteractive(i),i._interactiveChildren&&Gn(i,e)))}}function Hn(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._pickIndex!==-1&&e._removeInteractive(i),i._interactiveChildren&&Hn(i,e)))}}var qn={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,s=e==="dynamic",i=-1,o=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(i=pt(this),i!==0&&(o=this._isPickCandidate()||i===2));let n=this._pickIndex!==-1;o!==n?o?r._addInteractive(this):r._removeInteractive(this,s):n&&s!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",h=e==="none"||!this._interactiveChildren,d=t==="none"||!this._interactiveChildren;a===c&&h===d||h&&d||this.children.length===0||(i===-1&&(i=pt(this)),i!==0&&(d?is(this,r):h?ss(this,r,c||i===2):i!==2&&(c?Gn(this,r):Hn(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=pt(this);if(r===0)return;let s=this._view3d.events;t?ss(this,s,this.isInteractive()||r===2):is(this,s)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=Jt(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&pt(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new K,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var Wn={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function os(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var Pt=class xr extends X{static defaultOptions={...X.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return xr._spriteQuad??=(()=>{let e=new xr({flipV:!0});return e.destroy=Ut,e})()}constructor(e={}){let r={...xr.defaultOptions,...e},{width:s,height:i,flipV:o}=r,n=os(r.widthSegments,1),a=os(r.heightSegments,1),c=(n+1)*(a+1),h=n*a*2,d=new Float32Array(c*3),l=new Float32Array(c*3),u=new Float32Array(c*2),m=c>65536?new Uint32Array(h*3):new Uint16Array(h*3),f=s*.5,g=i*.5,C=1/n,x=1/a,T=0,y=0,v=0;for(let F=0;F<=a;++F){let k=F*x;for(let p=0;p<=n;++p){let _=p*C;d[T++]=_*s-f,d[T++]=k*i-g,d[T++]=0,l[y++]=0,l[y++]=0,l[y++]=1,u[v++]=_,u[v++]=o?1-k:k}}let D=n+1,b=0;for(let F=0;F<a;++F){let k=(F+0)*D,p=(F+1)*D;for(let _=0;_<n;++_){let w=k+_,S=p+_;m[b++]=w,m[b++]=w+1,m[b++]=S,m[b++]=S,m[b++]=w+1,m[b++]=S+1}}super({...r,positions:d,normals:l,uvs:u,indices:m})}};var Kn={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},jn={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},$n={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},Yn={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},Xn={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},Qn={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var ea={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},Zn=new WeakMap,Jc=0;function el(t,e){let r=Zn.get(t);if(r)return r;let s=Object.create(null);if(e)for(let i in e.uniformStructures)s[i]=e.uniformStructures[i].type;return r={name:`effectFragment:${Jc++}`,bindings:{fx:s},gpu:{header:t.gpu},gl:{header:t.gl}},Zn.set(t,r),r}function tl(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=Q.WHITE.source,r.uTextureSampler=new Pr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=Q.WHITE.source,r.uTexture2Sampler=new Pr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=Yt);let s=new ct(r);return{group:s,color:e.color?{group:s,slot:"uTexture"}:null,color2:e.color2?{group:s,slot:"uTexture2"}:null,depth:e.depth?{group:s,slot:"uFxDepthTexture"}:null}}var Jn=[0,0,1,1],Fe=class extends de{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:V.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new Wt;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=tl(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new Ve({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(Jn),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(Jn),type:"vec4<f32>"}}),this._fxhBindGroup=new ct({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=rt(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(ei(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=rt(e).projection.elements,s=this._fxhUniforms.uniforms.uFxClip;s[0]=e.near,s[1]=e.far,s[2]=r[0],s[3]=this._isWebGL?r[5]:-r[5];let i=this._fxhUniforms.uniforms.uFxTexel;i[0]=1/t.activeViewport.width,i[1]=1/t.activeViewport.height;let o=t.renderer.renderTarget.isFrontFaceInverted();i[2]=(this._isWebGL?0:1)^(o!==t.defaultFrontFaceInverted?1:0),i[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[Kn];this._reads.color&&t.push(jn),this._reads.color2&&t.push($n),this._reads.depth&&t.push(this._isWebGL?Xn:Yn),t.push(el(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,Qn)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var ta=class extends Fe{constructor(t){super({renderer:t.renderer,label:"output",fragment:ea,reads:{color:t.source},writes:t.writes??null,extraBits:xi(t.toneMapping)})}};var ra=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var sa=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Bt=class extends ra{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,s){t.uniforms[e][r]=s,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let s=sa.test(r.gpu)||sa.test(r.gl);t.addPass(new Fe({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:s?t.sceneDepth:void 0},writes:e.output}))}};var kt=class extends H{batch;constructor(t){let{size:e,parent:r,cull:s,instanceData:i,...o}=$(t);super({label:"BatchedMesh3D",...o}),this.batch=new pr({size:e,renderData:this,instanceData:i}),this.batch.cull=s??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,s,i,o){this.batch.setInstanceDataAt(t,e,r,s,i,o)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let s=e[r].geometry;s&&(t.has(s)||(t.add(s),s.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=Ge(t,"geometry"),r=Ge(t,"material");if(e||r){let s=new Set,i=new Set;for(let o of this.batch.items)e&&o.geometry&&!s.has(o.geometry)&&(s.add(o.geometry),o.geometry.destroy(!0)),r&&o.material&&!i.has(o.material)&&(i.add(o.material),o.material.destroy(t))}this.batch.destroy()}};var yr=class Ye extends H{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new K;view=new K;viewProjection=new K;frustum=new hi;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new at(0,0,1,1);jitter=new Vt;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:s,zoom:i,near:o,far:n,orthographicSize:a,clippingPlane:c,renderTexture:h,...d}={...Ye.defaultOptions,...$(e)};super({label:"Camera3D",...d}),this.mode=r,this.fov=s,this.zoom=i,this.near=o,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=h??null}usePerspective(e=Ye.defaultOptions.fov,r=Ye.defaultOptions.near,s=Ye.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=s}useOrthographic(e=Ye.defaultOptions.orthographicSize,r=Ye.defaultOptions.near,s=Ye.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=s}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let s=this.orthographicSize/this.zoom;r.makeOrthographic(-s,s,s/e,-s/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*Ot/2)/this.zoom}};var Ae=class extends H{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:s,shadow:i,...o}=t;super(o),this._color=new _e(e),this.intensity=r??1,this.castShadow=s??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},i&&(i.bounds!==void 0&&(this.shadow.bounds=i.bounds),i.cascades!==void 0&&(this.shadow.cascades=i.cascades),i.update!==void 0&&(this.shadow.update=i.update),i.maxDistance!==void 0&&(this.shadow.maxDistance=i.maxDistance),i.lambda!==void 0&&(this.shadow.lambda=i.lambda),i.bias!==void 0&&(this.shadow.bias=i.bias),i.normalBias!==void 0&&(this.shadow.normalBias=i.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(di(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var Xe=class ia extends Ae{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...ia.defaultOptions,...$(e)})}};var oa=class na extends Ae{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:s,...i}={...na.defaultOptions,...$(e)};super({label:"PointLight",...i}),this.range=r,this.radius=s,this.castShadow&&W("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var aa=class ca extends Ae{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:s,coneAngle:i,penumbra:o,...n}={...ca.defaultOptions,...$(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=s,this.coneAngle=i,this.penumbra=o}};var ns=new K,la=0,ha=class da{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++la;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...da.defaultOptions,...$(e)};let{parent:r,joints:s,inverseBindMatrices:i,labels:o,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=s.length,this.parent=r,this.joints=s,this.inverseBindMatrices=i,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(o){this._labelToIndex=Object.create(null);for(let a=0;a<o.length;a++)this._labelToIndex[o[a]]=a}n&&(ns.fromArray(n).getInverse(ns,!0),this._bindShapeInverse=new Float32Array(ns.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,s,i,o,n,a,c,h=1,d=1,l=1){let u=e*3;this.localPosition[u+0]=r,this.localPosition[u+1]=s,this.localPosition[u+2]=i;let m=e*4;this.localRotation[m+0]=o,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let f=e*3;this.localScale[f+0]=h,this.localScale[f+1]=d,this.localScale[f+2]=l,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?K.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&K.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];K.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++la,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:s,src:i}=e[r];i._localTransformDirty&&(i.updateLocalTransform(),i._localTransformDirty=!1);let o=i.localTransform.elements,n=i.quaternion,a=i.scale,c=s*3,h=s*4,d=this.localPosition,l=this.localRotation,u=this.localScale;(d[c]!==o[12]||d[c+1]!==o[13]||d[c+2]!==o[14]||l[h]!==Math.fround(n.x)||l[h+1]!==Math.fround(n.y)||l[h+2]!==Math.fround(n.z)||l[h+3]!==Math.fround(n.w)||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z))&&(d[c]=o[12],d[c+1]=o[13],d[c+2]=o[14],l[h]=n.x,l[h+1]=n.y,l[h+2]=n.z,l[h+3]=n.w,u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let s=e*3,i=e*4,o=e*3,n=e*16,a=this.localPosition[s+0],c=this.localPosition[s+1],h=this.localPosition[s+2],d=this.localRotation[i+0],l=this.localRotation[i+1],u=this.localRotation[i+2],m=this.localRotation[i+3],f=this.localScale[o+0],g=this.localScale[o+1],C=this.localScale[o+2],x=d+d,T=l+l,y=u+u,v=d*x,D=d*T,b=d*y,F=l*T,k=l*y,p=u*y,_=m*x,w=m*T,S=m*y;r[n+0]=(1-(F+p))*f,r[n+1]=(D+S)*f,r[n+2]=(b-w)*f,r[n+3]=0,r[n+4]=(D-S)*g,r[n+5]=(1-(v+p))*g,r[n+6]=(k+_)*g,r[n+7]=0,r[n+8]=(b+w)*C,r[n+9]=(k-_)*C,r[n+10]=(1-(v+F))*C,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=h,r[n+15]=1}};var rl=new K,ua=new N,ma=new Ue,fa=new N;function ga(t,e){if(t instanceof te)e.add(t.material);else if(t instanceof kt){let s=t.batch.items;for(let i=0;i<s.length;i++)s[i].material&&e.add(s[i].material)}let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i instanceof cs||ga(i,e)}}function pa(t,e){if(typeof e=="function"){let s=new Map;return t.map(i=>{let o=s.get(i);return o||s.set(i,o=e(i)),o})}if(Array.isArray(e))return t.map((s,i)=>e[i]??s);let r=e;return t.map(s=>s.label!==void 0&&r[s.label]||s)}var cs=class as extends H{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof nr&&(e={source:e});let{source:r,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,hitVolume:c,width:h,height:d,depth:l,parent:u,materials:m,...f}={...as.defaultOptions,...$(e)};super({label:"Model3D",...f}),this.source=r,m&&(this._materials=pa(r.materials,m));let g=r._descriptor,C=this.skeletons,x={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:i,receiveShadow:o},{nodeMap:T,detachedSkinnedNodes:y}=x;if(g.skins&&g.skins.forEach(v=>{let D=new ha({parent:v.skeletonParent,joints:v.skeletonJoints,inverseBindMatrices:v.inverseBindMatrices,labels:v.skeletonLabels,bindShapeMatrix:v.bindShapeMatrix});if(C.push(D),!!v.skeletonNodes)for(let b=0;b<v.skeletonNodes.length;b++){let F=v.skeletonNodes[b],k=g.nodes?.[F];if(k){let p=k.position,_=k.rotation,w=k.scale;D.setLocalTRS(b,p?.[0]??0,p?.[1]??0,p?.[2]??0,_?.[0]??0,_?.[1]??0,_?.[2]??0,_?.[3]??1,w?.[0]??1,w?.[1]??1,w?.[2]??1)}T[F]={skeleton:D,boneIndex:b}}}),g.scenes&&g.scenes.length>0){let v=g.scenes[g.defaultScene??0];s&&(v=r.scene[s]||v),v.children&&v.children.forEach(D=>{let b=this._createNode(D,x);b.length&&this.addChild(...b)})}else if(g.nodes&&g.nodes.length>0){let v=this._createNode(0,x);v.length&&this.addChild(...v)}for(let[v,D]of y){let b=T[D];(b instanceof H?b:this).addChild(T[v])}if(g.skins)for(let v=0;v<g.skins.length;v++){let D=C[v],b=g.skins[v].skeletonNodes;if(b)for(let F=0;F<b.length;F++){let k=b[F];if(y.has(k))continue;let p=T[k];p instanceof H&&D.bindContainerBone(F,p)}}Object.keys(r.animations).length&&(this.player=new Fi({target:this,animations:r.animations,nodeMap:T,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),h!==void 0&&(this.width=h),d!==void 0&&(this.height=d),l!==void 0&&(this.depth=l),u?.addChild(this)}_createMesh(e,r){let s=this.source.geometries[e.geometry];if(!s)return new H;let i=e.materials||[],o=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=s[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(d,l)=>{let u=i[l],m=new te({geometry:d,material:this.materials[u],skeleton:o,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:u}),m};if(s.length===1)return c(s[0],0);let h=new H;return s.forEach((d,l)=>h.addChild(c(d,l))),a&&(h.weights=a),h}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new H;let{type:s,color:i,intensity:o,range:n,coneAngle:a,penumbra:c}=r;return s===0?new Xe({color:i,intensity:o}):s===1?new oa({color:i,intensity:o,range:n}):s===2?new aa({color:i,intensity:o,range:n,coneAngle:a,penumbra:c}):new H}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new H;let{mode:s,fov:i,near:o,far:n,orthographicSize:a}=r,c=new yr({mode:s===1?"orthographic":"perspective",fov:i,near:o,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let s=this.source._descriptor,i=s.nodes?.[e];if(!i)return[];let o=i.children?.flatMap(h=>this._createNode(h,r))??[];if(i.isJoint)return o;let n;i.geometry!==void 0?n=this._createMesh(i,r):i.light!==void 0?n=this._createLight(i):i.camera!==void 0?n=this._createCamera(i):n=new H;let a=i.skin!==void 0?s.skins?.[i.skin]:void 0,c=a!==void 0&&i.geometry!==void 0;return c?a.bindShapeMatrix&&(rl.fromArray(a.bindShapeMatrix).decompose(ua,ma,fa),n.position.copyFrom(ua),n.quaternion.copyFrom(ma),n.scale.copyFrom(fa)):(i.position&&n.position.fromArray(i.position),i.scale&&n.scale.fromArray(i.scale),i.rotation&&n.quaternion.fromArray(i.rotation)),i.label&&(n.label=i.label),i.visible===!1&&(n.visible=!1),o.length&&n.addChild(...o),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&pa(this.source.materials,e);let r=this.materials;for(let{mesh:s,index:i}of this._builtMeshes){let o=s.parent;for(;o&&o!==this;)o=o.parent;o&&(s.material=r[i])}}static from(e,r){return new as({...r,source:e})}unload(){super.unload();let e=new Set;ga(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function _a(t,e){let r=e.passes?.filter(p=>p.enabled)??[],s=r.filter(p=>p.stage==="beforeOpaque"),i=r.filter(p=>p.stage==="afterOpaque"),o=r.filter(p=>p.stage==="afterTransparent"),n=r.filter(p=>p.stage==="beforeToneMapping"),a=r.filter(p=>p.stage==="afterToneMapping");sl(t,n,a);let c=n.length>0,h=e.toneMapping,d=c&&h!=="custom"?h:void 0,l=zs(e.passes??[],e.sceneOutputs),u=n.length+a.length,m=(e.composite??!1)||u>0||l.length>0,f=d||m&&u===0?["outputPass"]:[],g=[...n,...f,...a],C=g[0],x=C instanceof Bt&&C.inputMips,T=t.view.antialias&&l.every(p=>Pn(t,p.format)),y=new on({globalTextureBindings:e.globalTextureBindings,defaultColor:p=>p.defaultTarget.colorTexture,defaultDepth:p=>p.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:T,autoGenerateMipmaps:x,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:T,label:"sceneDepth"}:void 0,sceneOutputs:l}),v=y.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),D=y.createDepth({label:"opaqueDepthCopy"}),b={renderer:t,opaqueColor:v,opaqueDepth:D},F=il(y,t);for(let p of s)p.build(y,b);y.addPass(new _n({renderer:t,attachedOutputs:l})),y.addPass(new mn({renderer:t,attachedOutputs:l})),y.addPass(new xn({renderer:t,attachedOutputs:l}));for(let p of i)p.build(y,b);y.addPass(new pn({renderer:t,opaqueDepthHandle:D})),y.addPass(new gn({renderer:t,opaqueColorHandle:v})),y.addPass(new yn({renderer:t,opaqueColorHandle:v,attachedOutputs:l})),y.addPass(new fn({renderer:t,opaqueColorHandle:v,opaqueDepthHandle:D})),y.addPass(new vn({renderer:t,attachedOutputs:l}));for(let p of o)p.build(y,b);let k=y.sceneColor;for(let p=0;p<g.length;p++){let _=g[p],w=g[p+1],S=w===void 0?null:y.createColor({autoGenerateMipmaps:w!=="outputPass"&&w.inputMips,format:d&&p>=n.length?"rgba8unorm":void 0,label:"effectChain"});_==="outputPass"?y.addPass(new ta({renderer:t,source:k,toneMapping:d,writes:S})):_.build(y,{...b,input:k,output:S}),S&&(k=S)}return y.compile(),{graph:y,handles:{opaqueColor:v,opaqueDepth:D,shadowMap:F}}}function sl(t,e,r){for(let s of[...e,...r])if(!(s instanceof Bt))throw new Error(`${s.constructor.name}: the '${s.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&ri(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function il(t,e){let r,s=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:s}),t.addPass(r),s}var ol=new ie,nl=new ee;function ls(t,e,r){let{center:s,radius:i}=nl.setFromBox(e.getLocalBounds(ol)),o=i>0?i:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),h=o/Math.sin(Math.min(c,a));t.near=h/100,t.far=h*100,t.position.set(s.x,s.y,s.z+h)}var xa=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var al={linear:Dn,exponential:Cn,exp2:Tn},cl=-1,ya=new Nt,gt=new Vt,_t=new K,Ee=new K,we=new N,ll=new it,Mt=class hs extends Ss{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new Ts({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=Qt.none;_fog=null;_fogBit=null;_environment=null;_envBit=Zr;_meshSlots=new xa;meshes=new ht("_allMeshIndex");_skinnedMeshes=new ht("_skinnedMeshIndex");_morphedMeshes=new ht("_morphedMeshIndex");_sceneBatch=new pr({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new Jo;_shadowDataList=new In;_hasShadows=!1;_bonePit=new $o;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:s,width:i,height:o,anchor:n,shadowQuality:a,shadowFilter:c,environment:h,background:d,toneMapping:l,exposure:u,fog:m,cull:f,composite:g,resolution:C,graph:x,passes:T,parent:y,autoResize:v,...D}={...hs.defaultOptions,...$(e)};this.events=new Un(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=h??null,this.background=d??null,this._toneMapping=l,this.exposure=u,this._composite=g??!1,this.resolution=C??"inherit",this._buildGraph=x,T&&(this._passes=T.slice()),m&&(this.fog=m),this.anchor=n,this._width=i,this._height=o,this.autoResize=v,this.root=r??new H,this._attach(this.root),this._sceneBatch.cull=f??"gpu",this.camera=s??new yr,Object.assign(this,D),y?.addChild(this)}static from(e,r={}){let{scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c,light:h,...d}=r,l=new cs({source:e,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c}),u=d.camera??l.cameras[0],m=new hs({...d,root:l,camera:u});return u||(m.autoResize?m._frameOnResize=!0:ls(m.camera,l,m.width/m.height)),h!==!1&&!m.lights.length&&m.camera.addChild(new Xe),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,ls(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,s=!1){let i=this._camera;if(i.getGlobalTransform(Ee,s),Ee.getInverse(Ee),we.copyFrom(e).applyAffineMatrix4(Ee),i.mode==="perspective"&&we.z>=0)return null;let o=this._width,n=this._height,{x:a,y:c,width:h,height:d}=i.viewport,l=h*o,u=d*n;return!(l>0)||!(u>0)?(Ie("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(i.computeProjection(l/u,_t),we.applyMatrix4(_t),gt.x=(a-this._anchor.x)*o+(we.x*.5+.5)*l,gt.y=(c-this._anchor.y)*n+(.5-we.y*.5)*u,this.getGlobalTransform(ya,s).apply(gt,r))}screenToRay(e,r=new it,s=!1){let i=this._camera,o=this._width,n=this._height,{x:a,y:c,width:h,height:d}=i.viewport,l=h*o,u=d*n;if(!(l>0)||!(u>0))return Ie("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(ya,s).applyInverse(e,gt);let m=(gt.x-(a-this._anchor.x)*o)/l*2-1,f=1-(gt.y-(c-this._anchor.y)*n)/u*2;return i.computeProjection(l/u,_t),_t.getInverse(_t),we.set(m,f,cl).applyMatrix4(_t),i.getGlobalTransform(Ee,s),i.mode==="perspective"?(Ee.extractPosition(r.origin),we.applyAffineMatrix4(Ee),r.direction.copyFrom(we).subtract(r.origin).normalize()):(we.z=0,we.applyAffineMatrix4(Ee,r.origin),r.direction.set(0,0,-1).transformDirection(Ee)),r}screenToWorld(e,r,s,i=!1){let o=this.screenToRay(e,ll,i);return typeof r=="number"?o.at(r,s):o.intersectPlane(r,s)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=Qt[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?al[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?Zr:e instanceof Se?bn:wn;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof Se||typeof e=="object"&&"skyColor"in e?e:_e.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let s=0;s<e.length;s++){let i=e[s];if(!(!i._worldVisible||i.type==="ambient")){if(r>=32)return;if(r++,!!i.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let s=this._meshBatches[r],i=s.items;for(let o=0;o<i.length;o++)i[o]._batchDirty=!0;if(s._dirtyIndices){for(let o=0;o<i.length;o++)s._dirtyIndices[o]=o;s._dirtyCount=i.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,s=this._height,{x:i,y:o}=this._anchor;e.minX=-i*r,e.maxX=e.minX+r,e.minY=-o*s,e.maxY=e.minY+s}_attach(e,r=pt(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let s=e._eventMode,i=s==="none"||!e._interactiveChildren||r===0?0:s==="static"||s==="dynamic"?2:r,o=e.children;for(let n=0;n<o.length;n++)this._attach(o[n],i);e instanceof kt?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof te?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof Ae&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&s!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let s=0;s<r.length;s++)this._detach(r[s]);if(e instanceof kt){let s=this._meshBatches.indexOf(e.batch);s>0&&(this._meshBatches.splice(s,1),this._meshBatchesDirtyId++)}else if(e instanceof te){let s=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(s,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof Ae){let s=this.lights.indexOf(e);s>-1&&this.lights.splice(s,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,s){let i=this.resolution==="inherit"?s:this.resolution,o=this._composite||i!==s;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:o,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):_a(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:Qt[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===V.NONE)continue;let h=this.passByBit[c.bit];if(c.camera){if(h)continue}else if(h&&!h.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===V.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?s:i}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof te&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),Ge(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let s=this._morphedMeshes.items;for(let i=0;i<s.length;i++){let o=s[i]._morph;o._store?.freeSlot(o)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function va(){bt.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),bt.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),bt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),bt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}et.add(So,Do,Vi,Mo);et.mixin(H,qn);et.mixin(Mt,Wn);var hl=[{extension:{type:ge.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-VLKOH4J5.js")},{extension:{type:ge.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-KFGZVANN.js")}];va();et.add(...hl);var dl={gpu:`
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
`},ul={gpu:`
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
`},ml={gpu:`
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
`},fl={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},ds=class ba extends Bt{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new Ve({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new Ve({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new Ve({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:s,radius:i,levels:o,resolution:n,...a}={...ba.defaultOptions,...$(e)};super(a),this.levels=Math.max(1,Math.round(o)),this.resolution=n,this.threshold=r,this.intensity=s,this.radius=i}build(e,r){let s=e.sceneIsLinear?si(r.renderer):void 0,i=[];for(let o=0;o<this.levels;o++)i.push(e.createColor({resolution:this.resolution/2**o,format:s,label:`bloomLevel${o}`}));e.addPass(new Fe({renderer:r.renderer,label:"bloom:bright",fragment:dl,uniforms:this._brightUniforms,reads:{color:r.input},writes:i[0]}));for(let o=1;o<this.levels;o++)e.addPass(new Fe({renderer:r.renderer,label:`bloom:down${o}`,fragment:ul,reads:{color:i[o-1]},writes:i[o]}));for(let o=this.levels-2;o>=0;o--)e.addPass(new Fe({renderer:r.renderer,label:`bloom:up${o}`,fragment:ml,uniforms:this._upUniforms,reads:{color:i[o+1]},writes:i[o],blendMode:"normal"}));e.addPass(new Fe({renderer:r.renderer,label:"bloom:combine",fragment:fl,uniforms:this._combineUniforms,reads:{color:r.input,color2:i[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};var pl=`{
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
}`,gl=`{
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
}`,Rt={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:pl}},gpu:{fragment:{lobePostLighting:gl}}},Ft={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>"}},gl:{fragment:{material:`{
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
  }`}}};var wa=["rx","ry","rz","tx","ty","tz"],vr=Math.PI/180,_l={neck1:[2.2,.7],neck2:[2.6,.6],head:[3.2,.55],jaw:[6,.6],l_arm:[3.2,.55],l_fore:[3.4,.5,.04],l_up:[3.2,.45,.05],l_up2:[3,.42,.06],l_mid:[3,.45,.05],l_low:[3,.45,.06],r_arm:[3.2,.55],r_fore:[3.4,.5,.04],r_up:[3.2,.45,.05],r_up2:[3,.42,.06],r_mid:[3,.45,.05],r_low:[3,.45,.06],tail1:[2.2,.5],tail2:[2,.4,.15],leg_b:[3,.6],leg_b2:[3.2,.55,.08],foot_b:[3.6,.5,.1],arm1:[3,.6],arm2:[3.4,.5,.1]},Ta={tail1:[-.17,.17],tail2:[-.26,.26],leg_b:[-.12,.12],leg_b2:[-.17,.17],foot_b:[-.26,.26],arm1:[-.14,.07],arm2:[-.12,.26],jaw:[-.15,.02]},us={yaw:15*vr,pitch:16*vr,bank:18*vr},xl=[0,.16,.95];function Ca(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}function yl(t){let e=Ca(t),r=new Float32Array(256).map(()=>e()*2-1),s=i=>{let o=Math.floor(i),n=i-o,a=n*n*(3-2*n);return r[o&255]*(1-a)+r[o+1&255]*a};return i=>s(i)*.6+s(i*2.1+17)*.28+s(i*4.3+41)*.12}var ms=(t,e)=>Math.max(-e,Math.min(e,t)),vl=(t,[e,r])=>Math.max(e,Math.min(r,t)),Te=(t,e,r)=>t+(e-t)*r,gs=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)),Da={hover(t,e){return{legs:[{to:[(t()*2-1)*.08,(t()*2-1)*.05,(t()*2-1)*.08],dur:1.8+t()*2.2,hz:.5,flap:.8+t()*.2,face:t()*.6}]}},circle(t,e){let r=3+Math.floor(t()*3),s=t()<.5?1:-1,i=(.22+t()*.12)*e,o=(.22+t()*.14)*e,n=t()*Math.PI*2,a=[];for(let c=1;c<=r;c++){let h=n+s*c*(Math.PI*2/(r+.5));a.push({to:[Math.cos(h)*i,Math.sin(h*2)*.05*e,Math.sin(h)*o],dur:.9+t()*.5,hz:.75,flap:.9+t()*.3,face:.2})}return a.push({to:[0,0,0],dur:1.2,hz:.6,flap:.8,face:.4}),{legs:a}},dive(t,e){let r=t()<.5?-1:1;return{legs:[{to:[r*.06,.16*e,-.12],dur:.9+t()*.3,hz:.8,flap:1.35},{to:[r*.14,-.3*e,.35*e],dur:.8+t()*.2,hz:1.1,flap:.15,glide:1},{to:[-r*.05,.05,.12],dur:1.1,hz:.8,flap:1.3}],glow:[[1.7,.5],[2.4,0]]}},swoop(t,e){let r=t()<.5?-1:1;return{legs:[{to:[r*.3*e,-.06,.1],dur:1+t()*.4,hz:.7,flap:.9,glide:.4},{to:[-r*.25*e,.06,.3*e],dur:1.2+t()*.4,hz:.7,flap:1.1,face:.5},{to:[0,0,0],dur:1.2,hz:.6,flap:.9}]}},drift(t,e){let r=t()<.5?-1:1;return{legs:[{to:[r*.22*e,.04,-.05],dur:1.6+t()*.8,hz:.45,flap:.25,glide:.8},{to:[r*.1,-.02,.05],dur:1.2,hz:.5,flap:1}]}},approach(t,e){return{legs:[{to:[-.04,.02,.42*e],dur:1.1,hz:.7,flap:1.1,face:1},{to:[-.04,.04,.46*e],dur:1.6+t()*.8,hz:.6,flap:.85,face:1,roar:!0},{to:[0,0,.05],dur:1.2,hz:.55,flap:.9,face:.3}]}}},fs={hover:2,circle:3,dive:2,swoop:2.5,drift:1.5,approach:1.5},_s={roar(t,e){let r=.35+t()*.15,s=r+.16,i=s+.6+t()*.5,o=i+.8;return{dur:o,keys:{"neck1.rx":[[0,0],[r,-.03*e],[s,.05*e],[i,.04*e],[o,0]],"neck2.rx":[[0,0],[r,-.03*e],[s,.05*e],[i,.04*e],[o,0]],"head.rz":[[0,0],[r,-.04*e],[s,.08*e],[i,.06*e],[o,0]],"head.rx":[[0,0],[s,.05*e],[i,.04*e],[o,0]],"jaw.rz":[[0,0],[r,.01],[s,-.13*e],[i,-.11*e],[o,0]]},glow:[[0,0],[r,.2],[s,1],[i,.8],[o,0]],tremor:[s,i,.012*e],shake:[[s,.45*e]]}},swish(t,e){let r=t()<.5?1:-1,s=.35+t()*.2,i=s+.25+t()*.1,o=i+1.1+t()*.5;return{dur:o,keys:{"tail1.rz":[[0,0],[s,.1*r*e],[i,-.17*r*e],[i+.45,.05*r*e],[o,0]],"tail2.rz":[[0,0],[s,-.05*r*e],[i,.1*r*e],[i+.5,-.12*r*e],[o,0]]}}},kick(t,e){let r=.3+t()*.15,s=r+.18,i=s+.9+t()*.4;return{dur:i,keys:{"leg_b.rz":[[0,0],[r,.06*e],[s,-.09*e],[i,0]],"leg_b2.rz":[[0,0],[r,.1*e],[s,-.15*e],[s+.3,-.08*e],[i,0]],"foot_b.rz":[[0,0],[r,.15*e],[s,-.22*e],[s+.35,-.05*e],[i,0]]},shake:[[s,.12*e]]}},grab(t,e){let r=.3+t()*.1,s=r+.14,i=s+.9+t()*.4;return{dur:i,keys:{"arm1.rz":[[0,0],[r,.06*e],[s,-.12*e],[s+.35,-.06*e],[i,0]],"arm2.rz":[[0,0],[r,-.1*e],[s,.22*e],[s+.4,.1*e],[i,0]],"head.rx":[[0,0],[s,.03*e],[i,0]]},shake:[[s,.18*e]]}},look(t,e){let r=(t()*2-1)*.2*e,s=(t()*2-1)*.08*e,i=.25+t()*.15,o=.8+t()*1.4;return{dur:i+o+.7,keys:{"neck2.ry":[[0,0],[i,r*.35],[i+o,r*.3],[i+o+.7,0]],"head.ry":[[0,0],[i,r],[i+o,r*.9],[i+o+.7,0]],"head.rx":[[0,0],[i,s],[i+o,s],[i+o+.7,0]]}}}};function ps(t,e){if(e<=t[0][0])return t[0][1];for(let r=1;r<t.length;r++){let[s,i]=t[r];if(e<=s){let[o,n]=t[r-1];return n+(i-n)*gs((e-o)/(s-o||1))}}return t[t.length-1][1]}var br=class{constructor(e,r=1,s={}){this.skel=e,this.r=Ca(r),this.t=0,this.glow=0,this.flash=0,this.shake={x:0,y:0,vx:0,vy:0},this.pointer=null,this.external=null,this.noise=wa.map((i,o)=>yl(r*7+o)),this.s={};for(let i of e.bones){let[o,n,a=0]=_l[i.id]||[3,.6];this.s[i.id]={w:2*Math.PI*o,z:n,drag:a,x:new Float32Array(6),v:new Float32Array(6),tgt:new Float32Array(6)}}this.log=[],this.auto=s.auto??!0,this.mode="in",this.P=[0,0,0],this.V=[0,0,0],this.A=[0,0,0],this.W=[0,0,0],this.hz=.6,this.att=[0,0,0],this.flapAmp=0,this.flapHz=1.3,this.phase=0,this.glide=0,this.face=0,this.leg=null,this.plan=null,this.last=null,this.overlays=[],this.nextLook=2+this.r()*3,this.nextRoar=6+this.r()*6,this.nextLimb=3+this.r()*3,this.lastLimb=null,this.want={flap:.2,glide:0,face:0}}trigger(e,r=.8+this.r()*.4,s=1){if(_s[e]){let o=_s[e](this.r,r);this.overlays.push({name:e,a:o,t0:this.t,speed:s});for(let[n,a]of o.shake||[])(o.shakeAt||=[]).push([n,a]);return this.log.push([+this.t.toFixed(2),e,+r.toFixed(2)]),o}if(e==="summon"||e==="recall")return this.toggle();let i=Da[e](this.r,r);return this.plan={name:e,legs:i.legs,i:-1,t0:this.t,glow:i.glow},this.last=e,this.nextLeg(),this.log.push([+this.t.toFixed(2),e,+r.toFixed(2)]),i}nextLeg(){let e=this.plan;if(e.i++,e.i>=e.legs.length){this.plan=null;return}let r=this.leg=e.legs[e.i];r.t0=this.t;let s=this.mode==="out"?xl:[0,0,0];this.W=r.to.map((i,o)=>s[o]+i),this.hz=r.hz,this.want={flap:r.flap??.8,glide:r.glide??0,face:r.face??0},r.roar&&this.trigger("roar",1)}pick(){let e=Object.keys(fs).filter(i=>i!==this.last),r=this.r()*e.reduce((i,o)=>i+fs[o],0),s=e[0];for(let i of e)if(r-=fs[i],r<=0){s=i;break}this.trigger(s)}poke(){this.toggle()}toggle(){this.overlays=[],this.mode==="in"?(this.mode="out",this.plan={name:"summon",i:-1,legs:[{to:[0,-.2,-.9],dur:.35,hz:1.4,flap:0,glide:1},{to:[0,.1,0],dur:1.1,hz:.9,flap:1.5},{to:[0,0,0],dur:1.2,hz:.6,flap:.9,face:.5}]},this.phase=Math.PI/2,this.nextLeg(),this.summonAt=this.t,this.nextLook=this.t+3+this.r()*2,this.nextRoar=this.t+5+this.r()*5,this.log.push([+this.t.toFixed(2),"summon",1])):(this.mode="in",this.plan={name:"recall",i:-1,legs:[{to:[0,0,0],dur:1.6,hz:.9,flap:.3,glide:.3}]},this.nextLeg(),this.log.push([+this.t.toFixed(2),"recall",1]))}step(e){let r=Math.max(1,Math.ceil(e/.008333333333333333)),s=e/r;for(let i=0;i<r;i++)this.tick(s);this.apply()}tick(e){this.t+=e;let r=this.t,s=this.s,i=this.noise,o=this.mode==="out";if(this.plan&&this.leg&&r-this.leg.t0>=this.leg.dur&&this.nextLeg(),!this.plan&&o&&this.auto&&this.pick(),o&&r>=this.nextLook&&(this.overlays.some(_=>_.name==="look")||this.trigger("look"),this.nextLook=r+2.2+this.r()*3.5),o&&this.auto&&r>=this.nextLimb){let _=["swish","swish","kick","grab"].filter(S=>S!==this.lastLimb),w=_[Math.floor(this.r()*_.length)];this.overlays.some(S=>S.name===w)||(this.trigger(w),this.lastLimb=w),this.nextLimb=r+2.2+this.r()*4}o&&this.auto&&r>=this.nextRoar&&(this.overlays.some(_=>_.name==="roar")||this.trigger("roar"),this.nextRoar=r+7+this.r()*8),!o&&!this.plan&&(this.W=[0,0,0],this.want={flap:0,glide:0,face:0},this.hz=.9);let n=this.k=Te(this.k??0,o?1:0,Math.min(1,e*1.5)),a=[i[0](r*.23)*.05,i[4](r*.31+3)*.035,i[2](r*.19+7)*.06].map(_=>_*n),c=2*Math.PI*this.hz;for(let _=0;_<3;_++){let w=c*c*(this.W[_]+a[_]-this.P[_])-1.8*c*this.V[_];this.A[_]=Te(this.A[_],w,Math.min(1,e*12)),this.V[_]+=w*e,this.P[_]+=this.V[_]*e}let h=this.want;this.glide=Te(this.glide,h.glide,Math.min(1,e*3));let d=o||this.plan?h.flap:0;this.flapAmp=Te(this.flapAmp,d*(1-.7*this.glide)+(o?.12:.04),Math.min(1,e*3)),this.flapHz=Te(this.flapHz,1.05+.45*Math.min(1.4,d),Math.min(1,e*2)),this.phase+=2*Math.PI*this.flapHz*e;let l=this.phase+.35*Math.sin(this.phase),u=this.free=gs((this.P[2]-.08)/.3),m=Math.sin(l),f=this.flapAmp*u,g=.18*this.glide*u;for(let[_,w,S,B,P,R,M]of[["l_arm","l_fore","l_up","l_up2","l_mid","l_low",-1],["r_arm","r_fore","r_up","r_up2","r_mid","r_low",1]])s[_].tgt[2]+=M*(.36*f*m+g),s[_].tgt[1]+=-M*(.12*f*Math.cos(l)+.06*n*u),s[w].tgt[2]+=M*(.12*f*Math.sin(l-.5)+.3*g),s[S].tgt[2]+=M*.05*f*Math.sin(l-.9),s[P].tgt[2]+=M*.04*f*Math.sin(l-1),s[R].tgt[2]+=M*.04*f*Math.sin(l-1.1);this.face=Te(this.face,o?h.face:0,Math.min(1,e*1.5));let C=ms(.55*this.V[1]-.12*this.A[0]+.03*n*i[1](r*.4),us.pitch),x=ms(.22*this.A[2]+.05*n*i[3](r*.27),us.bank),T=ms(-this.face*12*vr+.35*this.V[0]*n+.04*n*i[5](r*.2),us.yaw),y=this.att,v=Math.min(1,e*5);y[0]=Te(y[0],C,v),y[1]=Te(y[1],T*u,v),y[2]=Te(y[2],x*u,v);let D=-.018*f*Math.cos(l)*n;this.root=[y[2],y[1],y[0],this.P[0],this.P[1]+D,this.P[2]],s.neck1.tgt[0]+=n*.025*i[2](r*.3+5),s.neck2.tgt[1]+=n*.04*i[3](r*.25+9),s.head.tgt[0]+=n*.03*i[5](r*.4+1),s.head.tgt[2]+=n*.025*i[2](r*.33+20),s.head.tgt[1]+=.08*this.face,this.pointer&&o&&(s.head.tgt[1]+=this.pointer[0]*.12,s.neck2.tgt[0]+=-this.pointer[1]*.05),s.tail1.tgt[2]+=n*(.06*i[1](r*.21+31)-.5*y[0]),s.tail2.tgt[2]+=n*.09*i[3](r*.27+47),s.leg_b2.tgt[2]+=n*(.04*i[0](r*.3+13)+.1*this.glide),s.foot_b.tgt[2]+=n*(.07*i[4](r*.35+17)+.14*this.glide),s.arm2.tgt[2]+=n*.05*i[5](r*.31+23);let b=0;if(this.plan?.glow&&(b=Math.max(b,ps([[0,0],...this.plan.glow],r-(this.plan.t0??r)))),this.overlays=this.overlays.filter(_=>{let w=(r-_.t0)*_.speed,S=_.a;if(w>S.dur)return!1;for(let B in S.keys){let[P,R]=B.split(".");s[P].tgt[wa.indexOf(R)]+=ps(S.keys[B],w)}if(S.glow&&(b=Math.max(b,ps(S.glow,w))),S.tremor&&w>S.tremor[0]&&w<S.tremor[1]&&(s.head.tgt[2]+=S.tremor[2]*Math.sin(w*140)*(1-(w-S.tremor[0])/(S.tremor[1]-S.tremor[0]))),S.shakeAt){for(let B of S.shakeAt)if(!B.done&&w>=B[0]){B.done=!0;let P=this.r()*Math.PI*2;this.shake.vx+=Math.cos(P)*B[1],this.shake.vy+=Math.sin(P)*B[1]}}return!0}),this.summonAt!=null){let _=r-this.summonAt;b=Math.max(b,_<.35?_/.35*.3:Math.max(0,1-(_-.35)/1.6)),this.flash=_<.35?gs(_/.35)*.5:Math.max(0,1-(_-.35)/.9),_>.35&&!this.kicked&&(this.kicked=!0,this.shake.vx+=.4,this.shake.vy-=.3),_>2.5&&(this.summonAt=null,this.kicked=!1,this.flash=0)}this.glow=Te(this.glow,b,Math.min(1,e*10));for(let _ of this.skel.bones){let w=s[_.id];if(w.drag&&_.p){let S=s[_.p.id].v;w.tgt[1]-=w.drag*S[1],w.tgt[2]-=w.drag*S[2]}for(let S=0;S<6;S++){let B=w.w*w.w*(w.tgt[S]-w.x[S])-2*w.z*w.w*w.v[S];w.v[S]+=B*e,w.x[S]+=w.v[S]*e}w.tgt.fill(0)}let F=900,k=18,p=this.shake;p.vx+=(-F*p.x-k*p.vx)*e,p.vy+=(-F*p.y-k*p.vy)*e,p.x+=p.vx*e,p.y+=p.vy*e}apply(){let e=this.external;for(let s of this.skel.bones){let i=this.s[s.id].x;s.rx=i[0],s.ry=i[1],s.rz=i[2],s.tx=i[3],s.ty=i[4],s.tz=i[5],e&&e[s.id]&&s.id!=="root"&&s.id!=="body"&&(s.rz=e[s.id].rz*.6+i[2]*.6)}let r=this.root;if(r){let s=this.skel.byId.root;[s.rx,s.ry,s.rz,s.tx,s.ty,s.tz]=r}for(let s of["body","chest","tail3","leg_f"]){let i=this.skel.byId[s];i&&(i.rx=i.ry=i.rz=i.tx=i.ty=i.tz=0,i.sc=1)}for(let s in Ta){let i=this.skel.byId[s];if(!i)continue;let o=this.pose?.[s];i.rz=o??vl(i.rz,Ta[s]),i.rx=i.ry=i.tx=i.ty=i.tz=0}}},Mx=[...Object.keys(Da),...Object.keys(_s)];var bl=[["root",null,[650,860],[650,780]],["body","root",[520,939],[677,678]],["chest","body",[677,678],[703,548]],["neck1","chest",[690,561],[611,417]],["neck2","neck1",[611,417],[637,319]],["head","neck2",[637,319],[989,170]],["jaw","head",[760,350],[960,400]],["arm1","chest",[850,700],[905,825]],["arm2","arm1",[905,825],[1080,760]],["tail1","body",[440,880],[110,905]],["tail2","tail1",[110,905],[0,1050]],["tail3","tail2",[0,1050],[200,1060]],["leg_b","body",[390,1040],[245,985]],["leg_b2","leg_b",[245,985],[155,1135]],["foot_b","leg_b2",[155,1135],[40,1220]],["leg_f","body",[520,1e3],[535,1180]],["l_arm","chest",[497,644],[430,450]],["l_fore","l_arm",[430,450],[372,250]],["l_up","l_fore",[372,250],[-30,-70]],["l_up2","l_up",[-30,-70],[-430,-380]],["l_mid","l_fore",[372,250],[-390,320]],["l_low","l_fore",[372,250],[72,694]],["r_arm","chest",[840,590],[950,380]],["r_fore","r_arm",[950,380],[1060,185]],["r_up","r_fore",[1060,185],[1330,110]],["r_up2","r_up",[1330,110],[1600,65]],["r_mid","r_fore",[1060,185],[1222,494]],["r_low","r_fore",[1041,261],[1028,600]]],At=[{id:"wing_far",z:-.34,root:[840,590],rootZ:.03,reach:520,relief:.1,bones:["r_arm","r_fore","r_up","r_up2","r_mid","r_low"],rough:.55},{id:"wing_near",z:-.16,root:[497,644],rootZ:.04,reach:560,relief:.1,bones:["l_arm","l_fore","l_up","l_up2","l_mid","l_low"],rough:.55},{id:"tail_b",parent:"tail_a",pivot:[110,905],eps:-.01,lift:-.05,reach:260,bones:["tail2"],rough:.4},{id:"tail_a",parent:"torso",pivot:[440,880],eps:-.01,lift:-.05,reach:320,bones:["tail1"],rough:.4},{id:"tail",z:-.03,relief:.14,join:{at:[470,880],reach:300,off:-.012},bones:["body"],rough:.4},{id:"foot",parent:"shin",pivot:[155,1135],eps:-.01,lift:.01,reach:120,bones:["foot_b"],rough:.4},{id:"shin",parent:"thigh",pivot:[245,985],eps:-.01,lift:.02,reach:150,bones:["leg_b2"],rough:.4},{id:"thigh",parent:"torso",pivot:[390,1040],eps:-.01,lift:.02,reach:150,bones:["leg_b"],rough:.4},{id:"leg",z:.02,relief:.1,join:{at:[520,985],reach:170,off:-.008},bones:["body"],rough:.4},{id:"arm_fore",parent:"arm_up",pivot:[905,825],eps:-.01,lift:.12,reach:220,bones:["arm2"],rough:.38},{id:"arm_up",parent:"torso",pivot:[850,700],eps:-.01,lift:.06,reach:170,bones:["arm1"],rough:.38},{id:"torso",z:.07,relief:.16,bones:["body"],rough:.38},{id:"neck",z:.17,relief:.14,join:{at:[690,575],reach:260,off:.012},bones:["chest","neck1","neck2","head"],rough:.35},{id:"jaw",parent:"neck",pivot:[760,350],eps:.01,lift:0,reach:100,bones:["jaw"],rough:.35},{id:"arm",z:.26,relief:.12,join:{at:[800,660],reach:220,off:.012},bones:["body"],rough:.38}],Sa=Object.fromEntries(At.map(t=>[t.id,t]));function ys(t,e,r,s,i){if(t.parent){let l=Math.min(1,Math.hypot(e-t.pivot[0],r-t.pivot[1])/t.reach),u=l*l*(3-2*l);return ys(Sa[t.parent],e,r,s,i)+t.eps+t.lift*u}let o=wl(t,e,r)+t.relief*(s-(i.mean[t.id]??.5));if(!t.join)return o;let n=t.join,a=Math.min(1,Math.hypot(e-n.at[0],r-n.at[1])/n.reach),c=a*a*(3-2*a),h=Sa.torso,d=h.z+n.off+h.relief*(s-(i.mean.torso??.5));return d+(o-d)*c}var Cr=2,nt=7.3,wr=t=>(nt-t)/nt;function wl(t,e,r){if(!t.root)return t.z;let s=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,i=Math.min(1,s),o=i*i*(3-2*i);return t.rootZ+(t.z-t.rootZ)*o}var Qe=13,Ia=95,Pa=-.05;function Ba(t){let[e,r]=t.card,[s,i,o,n]=t.art_rect,a=Cr/e,c=r*a,[h,d]=t.offset||[0,0];return{s:a,H:c,aw:o,ah:n,ox:h,oy:d,full:!!t.space,x:l=>(s+l-e/2)*a,y:l=>(r/2-i-l)*a,artRect:[(s-e/2)*a,(r/2-i)*a,o*a,n*a]}}function Tl(t,e,r,s){let i=Math.cos(t),o=Math.sin(t),n=Math.cos(e),a=Math.sin(e),c=Math.cos(r),h=Math.sin(r);return s[0]=c*n,s[1]=c*a*o-h*i,s[2]=c*a*i+h*o,s[3]=h*n,s[4]=h*a*o+c*i,s[5]=h*a*i-c*o,s[6]=-a,s[7]=n*o,s[8]=n*i,s}function Cl(t,e,r){let s=t.r,i=e.r,o=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=s[n*3]*i[a]+s[n*3+1]*i[3+a]+s[n*3+2]*i[6+a];for(let n=0;n<3;n++)r.t[n]=s[n*3]*e.t[0]+s[n*3+1]*e.t[1]+s[n*3+2]*e.t[2]+t.t[n];return r}var xs=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),Tr=class{constructor(e,r={mean:{}},s=()=>!0){this.bones=bl.map(([i,o,n,a])=>{let c=At.find(f=>s(f.id)&&f.bones.includes(i))||At.find(f=>f.bones.includes(i)),[h,d]=n,[l,u]=a,m=c?ys(c,h,d,r.mean[c.id]??r.mean.torso??.5,r):.05;return{id:i,parent:o,headPx:[h,d],tailPx:[l,u],pivot:[e.x(h)*wr(m),e.y(d)*wr(m),m],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:xs(),local:xs()}}),this.byId=Object.fromEntries(this.bones.map(i=>[i.id,i]));for(let i of this.bones)i.p=i.parent?this.byId[i.parent]:null}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=xs();for(let r of this.bones){let s=r.local,[i,o,n]=r.pivot;if(Tl(r.rx,r.ry,r.rz,s.r),r.sc!==1)for(let a=0;a<9;a++)s.r[a]*=r.sc;s.t[0]=i+r.tx-(s.r[0]*i+s.r[1]*o+s.r[2]*n),s.t[1]=o+r.ty-(s.r[3]*i+s.r[4]*o+s.r[5]*n),s.t[2]=n+r.tz-(s.r[6]*i+s.r[7]*o+s.r[8]*n),r.p?(Cl(r.p.world,s,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(s.r),r.world.t.set(s.t))}}};function Dl(t,e,r,s){let i=s[0]-r[0],o=s[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*i+(e-r[1])*o)/(i*i+o*o||1)));return Math.hypot(t-r[0]-n*i,e-r[1]-n*o)}function ka(t,e,r,s,i,o,n){let[a,c,h,d]=e,l=h-a,u=d-c,m=Math.ceil(l/Qe),f=Math.ceil(u/Qe),g=new Uint8Array(m*f);for(let P=0;P<f;P++)for(let R=0;R<m;R++){let M=0;for(let E=P*Qe;E<Math.min(u,(P+1)*Qe)&&!M;E+=2)for(let G=R*Qe;G<Math.min(l,(R+1)*Qe);G+=2)if(r[E*l+G]>40){M=1;break}g[P*m+R]=M}let C=new Uint8Array(m*f);for(let P=0;P<f;P++)for(let R=0;R<m;R++){let M=0;for(let E=-1;E<=1;E++)for(let G=-1;G<=1;G++){let Z=R+G,ae=P+E;Z>=0&&ae>=0&&Z<m&&ae<f&&g[ae*m+Z]&&(M=1)}C[P*m+R]=M}let x=new Int32Array((m+1)*(f+1)).fill(-1),T=0;for(let P=0;P<f;P++)for(let R=0;R<m;R++)if(C[P*m+R])for(let[M,E]of[[R,P],[R+1,P],[R,P+1],[R+1,P+1]])x[E*(m+1)+M]<0&&(x[E*(m+1)+M]=T++);let y=new Float32Array(T*3),v=new Float32Array(T*3),D=new Float32Array(T*2),b=new Float32Array(T),F=t.bones.map(P=>o.byId[P]),k=Math.min(3,F.length),p=new Uint8Array(T*k),_=new Float32Array(T*k),w=(P,R)=>s[Math.min(u-1,Math.max(0,Math.round(R)))*l+Math.min(l-1,Math.max(0,Math.round(P)))]/255,S=(P,R)=>ys(t,a+P-i.ox,c+R-i.oy,w(P,R),n);for(let P=0;P<=f;P++)for(let R=0;R<=m;R++){let M=x[P*(m+1)+R];if(M<0)continue;let E=Math.min(l,R*Qe),G=Math.min(u,P*Qe),Z=a+E-i.ox,ae=c+G-i.oy,yt=i.full?Ia:Math.min(Z,ae,i.aw-Z,i.ah-ae),Je=Math.max(0,Math.min(1,yt/Ia)),me=Je*Je*(3-2*Je),O=S(E,G);O=Math.min(O,Pa+(O-Pa)*me),y[M*3]=i.x(Z)*wr(O),y[M*3+1]=i.y(ae)*wr(O),y[M*3+2]=O,b[M]=1-me,D[M*2]=E/l,D[M*2+1]=G/u;let J=6,fe=(S(E+J,G)-S(E-J,G))/(2*J*i.s),pe=-(S(E,G+J)-S(E,G-J))/(2*J*i.s),ce=1/Math.hypot(fe,pe,1);v[M*3]=-fe*ce,v[M*3+1]=-pe*ce,v[M*3+2]=ce;let I=F.map((L,z)=>[z,Math.pow(1/(Dl(Z,ae,L.headPx,L.tailPx)+35),4)]);if(t.join){let L=t.join,z=Math.min(1,Math.hypot(Z-L.at[0],ae-L.at[1])/L.reach),Y=z*z*(3-2*z),j=I.reduce((q,U)=>q+U[1],0);for(let q of I)q[1]=q[1]/j*Y;I[0][1]+=1-Y}I.sort((L,z)=>z[1]-L[1]);let A=0;for(let L=0;L<k;L++)A+=I[L][1];for(let L=0;L<k;L++)p[M*k+L]=I[L][0],_[M*k+L]=I[L][1]/A}let B=[];for(let P=0;P<f;P++)for(let R=0;R<m;R++)if(C[P*m+R]){let M=x[P*(m+1)+R],E=x[P*(m+1)+R+1],G=x[(P+1)*(m+1)+R],Z=x[(P+1)*(m+1)+R+1];B.push(M,G,E,E,G,Z)}return{rest:y,nrm:v,uvs:D,pin:b,wIdx:p,wVal:_,K:k,bones:F,indices:new Uint32Array(B),count:T}}function Ma(t,e,r){let{rest:s,nrm:i,pin:o,wIdx:n,wVal:a,K:c,bones:h,count:d}=t;for(let l=0;l<d;l++){let u=s[l*3],m=s[l*3+1],f=s[l*3+2],g=i[l*3],C=i[l*3+1],x=i[l*3+2],T=0,y=0,v=0,D=0,b=0,F=0;for(let _=0;_<c;_++){let w=a[l*c+_];if(w<.001)continue;let S=h[n[l*c+_]].world,B=S.r,P=S.t;T+=w*(B[0]*u+B[1]*m+B[2]*f+P[0]),y+=w*(B[3]*u+B[4]*m+B[5]*f+P[1]),v+=w*(B[6]*u+B[7]*m+B[8]*f+P[2]),D+=w*(B[0]*g+B[1]*C+B[2]*x),b+=w*(B[3]*g+B[4]*C+B[5]*x),F+=w*(B[6]*g+B[7]*C+B[8]*x)}let k=o[l];if(k>0){let _=Math.min(1,k*2.5);T+=(u-T)*k,y+=(m-y)*k,v+=(f-v)*_,D+=(g-D)*k,b+=(C-b)*k,F+=(x-F)*k}let p=1/(Math.hypot(D,b,F)||1);e[l*3]=T,e[l*3+1]=y,e[l*3+2]=v,r[l*3]=D*p,r[l*3+1]=b*p,r[l*3+2]=F*p}}var Ze=new URLSearchParams(location.search),Aa=Ze.get("card")||"blue-eyes-white-dragon",Ea=`../../cards/jobs/${Aa}/`,xt=`${Ea}layers/pixi3d/`,vs=Ze.has("capture"),Le=.6,bs=Math.PI/180,Sl=Number(new URLSearchParams(location.search).get("self"))||.1,Il={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function Ra(t){return new Promise((e,r)=>{let s=new Image;s.onload=()=>{let i=document.createElement("canvas");i.width=s.width,i.height=s.height;let o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0);let n=o.getImageData(0,0,s.width,s.height).data;e({w:s.width,h:s.height,d:n})},s.onerror=()=>r(new Error("load "+t)),s.src=t})}var Fa=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let s=0;s<r.length;s++)r[s]=t.d[s*4+e];return r};async function Pl(){let t=document.getElementById("stage"),e=await fetch(xt+"layers.json").then(I=>{if(!I.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return I.json()}),r=Ba(e),s=Number(Ze.get("dpr"))||Math.min(2,devicePixelRatio||1),i=new Ms;await i.init({preference:Ze.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:s,autoDensity:!0,autoStart:!vs}),t.appendChild(i.canvas),document.body.dataset.renderer=i.renderer.name;let o=new ds({intensity:.7,radius:.55}),n=new Mt({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[o],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});i.stage.addChild(n);let a=n.camera;a.fov=28,a.position.set(0,0,nt),a.lookAt({x:0,y:0,z:0});let c=new Xe({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});c.position.set(-2.6,3.4,6),c.lookAt({x:0,y:0,z:0});let h=new Xe({color:10467583,intensity:1.3});h.position.set(5,1.5,1.2),h.lookAt({x:0,y:0,z:0}),n.root.addChild(c,h);let d=new H;n.root.addChild(d);let l=I=>Fs.load(I),u=(Ze.get("finish")||"secret")==="secret",[m,f,g,C]=await Promise.all(["face.png","../fx.png","../background.png","bg_n.png"].map(I=>l(xt+I))),x=new ve({baseColorTexture:m,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[Rt]});x.textures.foilMask=f,x.data.foilMix=[1,1,.35,r.H/Cr];let T=new te({geometry:new Pt({width:Cr,height:r.H,flipV:!0}),material:x,castShadow:!1});d.addChild(T);let[y,v,D,b]=r.artRect,F=y+D/2,k=v-b/2,p=new ve({baseColor:2763318,roughness:.85,metallic:0,extraBits:[Ft]}),_=(I,A,L,z)=>d.addChild(new te({geometry:new Pt({width:I,height:A}),material:p,position:L,rotation:z,castShadow:!1}));_(Le,b,{x:y,y:k,z:-Le/2},{x:0,y:Math.PI/2,z:0}),_(Le,b,{x:y+D,y:k,z:-Le/2},{x:0,y:-Math.PI/2,z:0}),_(D,Le,{x:F,y:v,z:-Le/2},{x:Math.PI/2,y:0,z:0}),_(D,Le,{x:F,y:v-b,z:-Le/2},{x:-Math.PI/2,y:0,z:0});let w=new ve({baseColorTexture:g,normalTexture:C,roughness:.75,emissive:{texture:g,color:16777215,strength:.5},extraBits:[Rt,Ft]});w.data.foilMix=[.34,.33,.33,b/D];let S=new te({geometry:new Pt({width:D,height:b,flipV:!0}),material:w,position:{x:F,y:k,z:-Le},castShadow:!1});d.addChild(S);let B={mean:Object.fromEntries(e.planes.map(I=>[I.id,I.depth_mean]))},P=I=>e.planes.some(A=>A.id===I),R=new Tr(r,B,P),M=new br(R,Number(Ze.get("seed"))||Math.random()*1e9|0),E=[],G=new ve({alphaMode:"mask",alpha:0,doubleSided:!0});for(let I of At){let A=e.planes.find(oe=>oe.id===I.id);if(!A)continue;let[L,z,Y,j]=await Promise.all([l(`${xt}${I.id}.png`),l(`${xt}${I.id}_n.png`),Ra(`${xt}${I.id}.png`),Ra(`${xt}${I.id}_d.png`)]),q=ka(I,A.box,Fa(Y,3),Fa(j,0),r,R,B),U=new X({positions:Float32Array.from(q.rest),normals:Float32Array.from(q.nrm),uvs:q.uvs,indices:q.indices,dynamic:!0,quantizeNormals:!1}),le=I.id==="neck",he=new ve({baseColorTexture:L,normalTexture:z,normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:I.rough,metallic:.1,emissive:{texture:L,color:16777215,strength:Sl},extraBits:le?[Rt,Ft,Il]:[Rt,Ft]}),xe=new te({geometry:U,material:G,castShadow:!0,receiveShadow:!1});if(d.addChild(xe),he.data.foilMix=[.34,.33,.33,1],le&&e.eye){let[oe,Oe,Et]=e.eye,[ne,Dr,Sr,ws]=A.box;he.data.eye=[(oe-ne)/(Sr-ne),(Oe-Dr)/(ws-Dr),Et/(Sr-ne),0],he.data.eyeColor=[1.6,.45,1.8,(ws-Dr)/(Sr-ne)]}let Ce=new te({geometry:U,material:he,castShadow:!1,receiveShadow:!0});d.addChild(Ce),E.push({p:I,pl:q,geometry:U,mat:he,mesh:Ce,caster:xe})}window.__verts=E.reduce((I,A)=>I+A.pl.count,0);let Z=E.find(I=>I.p.id==="neck").mat,ae=[p,w,...E.map(I=>I.mat)],yt=[y,v,y+D,v-b],Je=()=>{let I=d.getGlobalTransform?d.getGlobalTransform():d.worldTransform,A=I.elements??I.data??I,L=[A[0],A[1],A[2],0],z=[A[4],A[5],A[6],0],Y=[A[8],A[9],A[10],0],j=a.position,q=[L[0]*j.x+L[1]*j.y+L[2]*j.z,z[0]*j.x+z[1]*j.y+z[2]*j.z,Y[0]*j.x+Y[1]*j.y+Y[2]*j.z,0];for(let U of ae)U.data.clipR0=L,U.data.clipR1=z,U.data.clipR2=Y,U.data.clipCam=q,U.data.clipWin=yt},me=I=>{x.data.foil=I?.75:0,w.data.foil=I?.55:0;for(let A of E)A.mat.data.foil=0;document.querySelectorAll("[data-finish]").forEach(A=>A.setAttribute("aria-pressed",String(A.dataset.finish==="secret"===I)))};if(me(u),document.querySelectorAll("[data-finish]").forEach(I=>I.addEventListener("click",()=>me(I.dataset.finish==="secret"))),Ze.get("spine")==="1")try{let{createSpineDriver:I}=await import(new URL("../src/spine-driver.js",import.meta.url).href);M.spine=await I(Ea,Aa,r,M),document.body.dataset.spine="1"}catch(I){console.warn("Spine unavailable, own skeleton only:",I.message),document.body.dataset.spine="missing"}let O={x:0,y:0,tx:0,ty:0},J=Ze.get("pose")?.split(",").map(Number),fe=-1e9;t.addEventListener("pointermove",I=>{let A=t.getBoundingClientRect(),L=(I.clientX-A.left)/A.width*2-1,z=(I.clientY-A.top)/A.height*2-1;O.ty=L*24,O.tx=z*16,fe=performance.now(),M.pointer=[L,z]}),t.addEventListener("pointerleave",()=>{M.pointer=null}),t.addEventListener("click",()=>M.poke());let pe=window.__prof={ms:0,verts:0},ce=(I,A)=>{let L=performance.now();!J&&!vs&&A-fe>2500&&(O.tx=Math.sin(A/1500)*8,O.ty=Math.sin(A/2100)*18);let z=1-Math.exp(-I*7);O.x+=(O.tx-O.x)*z,O.y+=(O.ty-O.y)*z,d.rotation.set(O.x*bs,O.y*bs,0),M.spine?.update(I),M.step(I),R.update();for(let U of E)Ma(U.pl,U.geometry.positions,U.geometry.normals),U.geometry.attributes.aPosition.buffer.update(),U.geometry.attributes.aNormal.buffer.update();pe.ms+=(performance.now()-L-pe.ms)*.05;let Y=Z.data.eye;Y&&(Z.data.eye=[Y[0],Y[1],Y[2],.4+M.glow*3.2]);let j=M.P[2]>.03&&M.P[2]<.45;for(let U of E)U.p.id.startsWith("wing")&&(U.caster.castShadow=!j);w.emissive&&(w.emissive.strength=.5+M.flash*1.4),o.intensity=.7+M.flash*.5,a.position.set(M.shake.x*.03,M.shake.y*.03,nt),Je();let q=M.t;c.position.set(-2.6+Math.sin(q*.23)*1.2,3.4+Math.cos(q*.17)*.6,6),c.lookAt({x:0,y:0,z:0})};J&&(O.x=O.tx=J[0],O.y=O.ty=J[1]),vs?(window.cap={motion:M,rot:O,step(I,A=1){for(let L=0;L<A;L++)ce(I,0);i.render()},setRot(I,A){O.x=O.tx=I,O.y=O.ty=A},poke:()=>M.poke(),trigger:(I,A)=>M.trigger(I,A,1),auto(I){M.auto=I},pose(I){M.pose=I},screen(I,A,L){let z=R.byId[I],Y=z.pivot[2],j=(nt-Y)/nt,q=z.world,U=[r.x(A)*j,r.y(L)*j,Y],le=[0,1,2].map(ne=>q.r[ne*3]*U[0]+q.r[ne*3+1]*U[1]+q.r[ne*3+2]*U[2]+q.t[ne]),he=d.getGlobalTransform?d.getGlobalTransform():d.worldTransform,xe=he.elements??he.data??he,Ce=[0,1,2].map(ne=>xe[ne]*le[0]+xe[4+ne]*le[1]+xe[8+ne]*le[2]+xe[12+ne]),oe=t.getBoundingClientRect(),Oe=Math.tan(a.fov*bs/2),Et=a.position.z-Ce[2];return[oe.width/2+(Ce[0]-a.position.x)/(Et*Oe*oe.width/oe.height)*oe.width/2,oe.height/2-(Ce[1]-a.position.y)/(Et*Oe)*oe.height/2,le[2]]}},ce(0,0),i.render(),window.captureReady=!0):i.ticker.add(I=>ce(Math.min(I.deltaMS,50)/1e3,performance.now())),window.__fps={frames:0,t0:performance.now()},i.ticker.add(()=>{window.__fps.frames++})}Pl().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message});
