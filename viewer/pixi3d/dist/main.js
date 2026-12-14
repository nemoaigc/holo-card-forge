import"./chunk-YLX3L5WR.js";import{a as Js,b as eo,e as co}from"./chunk-XVALAC6X.js";import{$a as no,A as Bs,Aa as Ws,B as ks,Ba as er,C as Ms,Ca as js,Da as $s,E as H,Ea as Xs,F as Re,G as de,Ga as Pr,H as Lt,Ha as Ys,I as Rs,Ia as Qs,J as As,Ja as Zs,K as Fs,L as Es,M as Ls,N as Os,Na as to,O as Vs,Oa as Dt,Va as ro,Wa as io,Xa as so,Y as Ns,Z as Zt,_ as Jt,_a as oo,a as di,ab as _i,b as X,ba as Ir,bb as ao,c as ws,ca as We,d as Ts,db as Br,e as Cr,ea as pi,eb as lo,f as ct,fa as gi,g as Cs,h as Dr,ha as zs,i as Ke,j as ee,k as lt,ka as Us,l as Ds,m as we,n as Ss,o as ht,p as Is,q as Y,qa as dt,r as fi,ra as ut,ta as Ct,ua as Gs,va as je,wa as Hs,x as Sr,xa as qs,z as Ps,za as Ks}from"./chunk-KSPA4U2K.js";import{a as ho,h as uo}from"./chunk-P5NI7FLR.js";import{e as _s,f as br}from"./chunk-XFOYYSYP.js";import{b as wr}from"./chunk-XRCRXIQD.js";import"./chunk-F3Q4DUOW.js";import{a as bs}from"./chunk-Q2WBALNZ.js";import{g as Qt,k as vs}from"./chunk-JHHEGWGO.js";import"./chunk-367KAH2U.js";import{b as at,n as ys}from"./chunk-I2ZM75GX.js";import{a as us,j as vr,p as fs,q as ps,r as mi,s as gs,t as xs,w as Tr}from"./chunk-XXB7WEYN.js";import"./chunk-7UXCF2DN.js";import"./chunk-TRB2O2F4.js";import"./chunk-7PQMMIO2.js";import"./chunk-YWNNKYEG.js";import"./chunk-HSSJOAZK.js";import"./chunk-3TSDBUWL.js";import{A as yr,C as ms,E as Z,Q as Ft,R as qe,T as nt,V as ze,W as Yt,X as Et,a as Ve,b as Tt,d as Ne,e as fr,f as pr,g as gr,h as _r,n as J,o as xr,q as At,w as re,x as ui}from"./chunk-E7WXTQDG.js";import"./chunk-EK7ODJWE.js";var mo=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],i=r.times[r.times.length-1];i>t&&(t=i)}return t}};var te=class kr extends Et{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return kr._empty??=(()=>{let e=new kr({attributes:{}});return e.destroy=yr,e})()}bounds3D;boundsSphere;get vertexCount(){return Os(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new Lt("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),i="";for(let s=0;s<r.length;s++){let o=r[s],n=e[o];n.instance||(i+=`${o}:${n.format}|`)}return this._attributeKey=i,i}constructor(e){e={...kr.defaultOptions,...e};let{positions:r,uvs:i,normals:s,tangents:o,joints:n,weights:a,colors:c,colors1:l}=e,d=e.shrinkBuffersToFit,h={};if(e.attributes)h=e.attributes;else if(e.interleave)h=Ls(e,d);else{let u=(m,g,f,b,x)=>{let y=As(m,g,f,b,x);if(!y)return;let v=new Yt({data:y.data,label:`attribute-mesh-${g.toLowerCase().substring(1)}`,shrinkToFit:d,usage:ze.VERTEX|ze.COPY_DST});h[g]={buffer:v,format:y.format,stride:y.size*y.data.BYTES_PER_ELEMENT,offset:0}};u(r,"aPosition",3),u(i,"aUV",2),u(s,"aNormal",3,"norm",e.quantizeNormals??!0),u(o,"aTangent",4,"norm",e.quantizeTangents??!0),u(n,"aJoints",4,"int"),u(a,"aWeights",4,"norm"),u(c,"aColor",4,"norm"),u(l,"aColor1",4,"norm")}if(super({attributes:h,indexBuffer:e.indices instanceof Yt?e.indices:Vs(e.indices,h,d),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(u=>!!u.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:u,format:m}=Rs(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Es(u)}else this.bounds3D=new we;this.boundsSphere=new de().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let s=0;s<r.length;s++)r[s].unload();if(super.unload(),e===null&&!this.dynamic)return;let i=this._meshes.items;for(let s=0;s<i.length;s++)i[s]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function fo(t){return t.geometry instanceof te}function Mr(t,e){return e===null?null:typeof e=="string"?e==="box"?fo(t)?t.geometry.bounds3D:Is(t,new we,!1):e==="geometry"?fo(t)?t.geometry:(J("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(J(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof we?e:e instanceof de?e.radius<0?(J("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof te||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(J("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var xi=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var yi=new de,ae=class po extends Y{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=te.EMPTY,material:i=Ct.EMPTY,skeleton:s,castShadow:o,receiveShadow:n,billboardMode:a,weights:c,hitVolume:l,width:d,height:h,depth:u,parent:m,...g}={...po.defaultOptions,...re(e)};super({label:"Mesh3D",...g}),this._geometry=r,this._material=i,this._updatePlaceholderMask(),this.skeleton=s,o&&(this._enabledPassBits=H.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new xi(c??new Float32Array(r.morphTargetCount))),l!==void 0&&(this.hitVolume=l),d!==void 0&&(this.width=d),h!==void 0&&(this.height=h),u!==void 0&&(this.depth=u),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=Mr(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,i=r>0?new xi(new Float32Array(r)):void 0;this._morph=i;let s=this._view3d;s&&(e&&!i?s._morphedMeshes.remove(this):!e&&i&&s._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===te.EMPTY||this._material===Ct.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&H.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(H.SHADOW):this._disablePassBit(H.SHADOW)}enablePass(e){this._enablePassBit(fi.getOrAllocate(e))}disablePass(e){let r=fi.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(H.TRANSPARENT|H.TRANSMISSION)?r&~H.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new de;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(yi.copyFrom(r.boundsSphere),yi.radius+=r._morphBoundsExpansion,yi.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,i=this.worldTransform;if(r.writeWorldTransform(e,i.elements64),r.writesSpheres){let s=this._geometry;r.writeBoundingSphere(e,i.elements,0,s,this._morph?s._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,ht(e,"geometry")&&this._destroyGeometry(),ht(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var go=class Rr{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let i=0;i<r.tracks.length;i++)r.tracks[i].valueSize>Rr._scratchBuffer.length&&(Rr._scratchBuffer=new Float32Array(r.tracks[i].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,i=this.time+e*this.animationSpeed;(i>=r||i<0)&&(this.loop?r>0?(i%=r,i<0&&(i+=r),this._looped=!0):i=0:(i=i<0?0:r,this._completed=!0,this.stop())),this.time=i;let s=this.weight;if(s===0)return;let o=Rr._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let l=0;l<n.length;l++){let d=n[l],h=a[l];if(!h)continue;let u=c[l];if(!h.dirty)c[l]=d.evaluate(this.time,u,h.values),h.weight=s,h.dirty=!0;else{c[l]=d.evaluate(this.time,u,o);let m=h.weight+s;m>0&&d.blendInto(h.values,o,s/m),h.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,i=this._trackIndices;for(let s=0;s<e.length;s++){let o=r[s];i[s]=e[s].evaluate(this.time,i[s],o.values),o.binding.apply(o.values)}}};var ge=class{};var _o=class extends ge{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let i=0;i<r;i++)e[i]=t[i]}};var xo=class extends ge{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var yo=class extends ge{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],i=t[2],s=t[3],o=e*e+r*r+i*i+s*s;if(o===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(o);this._target.set(e*n,r*n,i*n,s*n)}};var vo=class extends ge{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var bo=class extends ge{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,i=t[0],s=t[1],o=t[2],n=t[3],a=i*i+s*s+o*o+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=i*c,r[e+1]=s*c,r[e+2]=o*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var wo=class extends ge{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var To=class extends ge{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var Co=class extends ge{apply(){}};function Do(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let s=t.boneIndex;switch(t.channel){case"position":return new vo(t.skeleton,s*3);case"quaternion":return new bo(t.skeleton,s*4);case"scale":return new wo(t.skeleton,s*3)}}let e=t.target;if(!e)return new Co;let r=t.channel,i=e[r];return i instanceof X||i instanceof Ss?new To(i):i instanceof lt||i instanceof Ds?new yo(i):typeof i=="number"?new xo(e,r):kc(i)?new _o(i):new Co}function kc(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var So=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var Io=class Po{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:i,nodeMap:s,autoUpdate:o,autoPlay:n}={...Po.defaultOptions,...re(e)};this.target=r,this._nodeMap=s,this._autoUpdate=o,i&&this.addAnimations(i);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,i])=>this._animations.set(r,i)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let i=0;i<e.length;i++)e[i].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let i=this._animations.get(e);if(!i)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=i}let r=this._stateCache.get(e);return r||(r=new go(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let i=0;i<r.length;i++)e._accumulators[i]=this._getAccumulator(r[i])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,i=this._states,s=i.length;this._updating=!0;for(let a=0;a<s;a++)i[a]._update(r);let o=this._accumulatorList,n=o.length;for(let a=0;a<n;a++){let c=o[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<s;a++)if(i[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let i=0;i<e.length;i++)e[i].playing&&(e[r++]=e[i]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(mi.shared.add(this._onTick,void 0,ps.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(mi.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let i=r.split("."),s=i.pop(),o=i.join("."),n,a,c=-1;if(this._nodeMap){let h=parseInt(o,10);if(!isNaN(h)){let u=this._nodeMap[h];u&&(u instanceof Y?n=u:(a=u.skeleton,c=u.boneIndex))}}if(!n&&!a){let h=Bo(this.target,o);n=h?.node,a=h?.skeleton,c=h?.boneIndex??-1}let l=Do({target:n,channel:s,skeleton:a,boneIndex:c}),d=new So(l,e.valueSize);return this._accumulators[r]=d,this._accumulatorList.push(d),d}};function Bo(t,e){if(t.label===e)return{node:t};if(t instanceof ae&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let i=Bo(r,e);if(i)return i}}function Mc(t,e,r){let i=0,s=r;for(;s-i>1;){let o=i+s>>1;t[o]<=e?i=o:s=o}return i}var Ot=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let i=this.valueSize;for(let s=0;s<i;s++)t[s]+=(e[s]-t[s])*r}evaluate(t,e,r){let i=this.times,s=this.values,o=i.length,n=this.valueSize;if(t<=i[0]){if(this.interpolation==="CUBICSPLINE"){let h=n;for(let u=0;u<n;u++)r[u]=s[h+u]}else for(let h=0;h<n;h++)r[h]=s[h];return 0}if(t>=i[o-1]){if(this.interpolation==="CUBICSPLINE"){let h=(o-1)*3*n+n;for(let u=0;u<n;u++)r[u]=s[h+u]}else{let h=(o-1)*n;for(let u=0;u<n;u++)r[u]=s[h+u]}return o-2}for(i[e]>t&&(e=Mc(i,t,e));e<o-1&&i[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let h=e*n;for(let u=0;u<n;u++)r[u]=s[h+u];return e}let c=i[e],l=i[a]-c,d=(t-c)/l;return this.interpolate(e,a,d,l,r),e}interpolate(t,e,r,i,s){let o=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,l=e*a,d=r*r,h=d*r,u=3*d-2*h,m=h-d,g=1-u,f=m-d+r;for(let b=0;b<n;b++){let x=o[c+n+b],y=o[c+n*2+b]*i,v=o[l+b]*i,w=o[l+n+b];s[b]=g*x+f*y+u*w+m*v}}else{let a=t*n,c=e*n;for(let l=0;l<n;l++){let d=o[a+l],h=o[c+l];s[l]=d+(h-d)*r}}}};var ko=class extends Ot{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let i=t[0],s=t[1],o=t[2],n=t[3],a=e[0],c=e[1],l=e[2],d=e[3];i*a+s*c+o*l+n*d<0&&(a=-a,c=-c,l=-l,d=-d),t[0]=i+(a-i)*r,t[1]=s+(c-s)*r,t[2]=o+(l-o)*r,t[3]=n+(d-n)*r}interpolate(t,e,r,i,s){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,i,s);let o=s[0],n=s[1],a=s[2],c=s[3],l=1/Math.sqrt(o*o+n*n+a*a+c*c);s[0]*=l,s[1]*=l,s[2]*=l,s[3]*=l}else lt.slerpFlat(s,0,this.values,t*4,this.values,e*4,r)}};var Ar=class extends Ot{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,i,s){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,i,s);return}let o=this.values,n=t*3,a=e*3,c=o[n],l=o[n+1],d=o[n+2];s[0]=c+(o[a]-c)*r,s[1]=l+(o[a+1]-l)*r,s[2]=d+(o[a+2]-d)*r}};var Mo=["right","left","top","bottom","front","back"],Ro={extension:{type:Ve.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return ct(t,".cubemap")},async load(t,e,r){let i=await(await fetch(t)).json(),s=t.substring(0,t.lastIndexOf("/")+1),o=await Promise.all(Mo.map(async c=>{let l=s+i[c];return[c,await r.load({src:l,parser:"texture"})]})),n=Object.fromEntries(o),a=wr.basename(t,".cubemap");return Ke.from({faces:n,label:a})},async unload(t,e,r){let i=t.source.faces,s=Mo.map(o=>i[o]._sourceOrigin);t.destroy(!0),await r.unload(s)}};var Fr={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function Er(t,e){if(e!==3)return t;let r=t.constructor,i=t.length/3,s=new r(i*4),o=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<i;n++){let a=n*3,c=n*4;s[c]=t[a],s[c+1]=t[a+1],s[c+2]=t[a+2],s[c+3]=o}return s}var vi={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var Rc="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Ac;function Ao(){return Ac??=URL.createObjectURL(new Blob([Rc],{type:"text/javascript;charset=utf-8"}))}var $e,Fc=0,Lr={},Vt={};function Fo(t){for(let e in Vt)Vt[e](new Error(`Draco worker: ${t}`)),delete Lr[e],delete Vt[e];$e?.terminate(),$e=void 0}function Ec(){return $e||($e=new Worker(Ao()),$e.onmessage=t=>{let{id:e,success:r,indices:i,attributes:s,error:o}=t.data;r&&i&&s?Lr[e]?.({indices:i,attributes:s}):Vt[e]?.(new Error(o??"Draco decode failed")),delete Lr[e],delete Vt[e]},$e.onerror=t=>Fo(t.message||"uncaught error"),$e.onmessageerror=()=>Fo("message deserialization failed"),$e.postMessage({type:"init",jsUrl:vi.jsUrl,wasmUrl:vi.wasmUrl})),$e}function Eo(t,e){let r=Ec(),i=Fc++;return new Promise((s,o)=>{Lr[i]=s,Vt[i]=o,r.postMessage({type:"decode",id:i,bufferViewBytes:t,attributeIds:e},[t])})}async function Lo(t,e,r,i){let s=t.bufferViews[i.bufferView],o=e[s.buffer],n=s.byteOffset??0,a=o.slice(n,n+s.byteLength),c={},l=Object.keys(i.attributes);for(let u=0;u<l.length;u++){let m=l[u],g=r.attributes[m];if(g===void 0)continue;let f=t.accessors[g];c[m]={dracoId:i.attributes[m],componentType:f.componentType}}let d=await Eo(a,c),h={indices:d.indices};for(let u=0;u<l.length;u++){let m=l[u];if(!d.attributes[m])continue;let g=Fr[m];if(g){let f=d.attributes[m];h[g]=g==="colors"||g==="colors1"?Er(f,t.accessors[r.attributes[m]].type==="VEC3"?3:4):f}else We(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return h}var bi;function Lc(){return bi||(bi=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),bi}async function Oo(t,e){let r=t.bufferViews;if(!r)return;let i=await Lc();await Promise.all(r.map(async s=>{let o=s.extensions?.EXT_meshopt_compression??s.extensions?.KHR_meshopt_compression;if(!o)return;let n=e[o.buffer],a=new Uint8Array(n,o.byteOffset??0,o.byteLength),c=await i.decodeGltfBufferAsync(o.count,o.byteStride,a,o.mode,o.filter??"NONE"),l=e.length;e.push(c.buffer),s.buffer=l,s.byteOffset=0,s.byteLength=o.count*o.byteStride,delete s.extensions?.EXT_meshopt_compression,delete s.extensions?.KHR_meshopt_compression}))}async function Or(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await Oo(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let i=new Map,s=[];for(let o=0;o<r.length;o++){let n=r[o].buffer;i.has(n)||(i.set(n,s.length),s.push(e[n]))}for(let o=0;o<r.length;o++)r[o].buffer=i.get(r[o].buffer);e.length=0;for(let o=0;o<s.length;o++)e.push(s[o])}var Vr=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!Zt.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var Oc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Vc={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},Nr={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function Vo(t){let e=Oc[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=Vc[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let i=t.componentType===5126,s=e===3?i?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${s}`}var wi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nc={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},No={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function Xe(t,e,r,i=!1){let s=t.accessors[r];if(s.sparse)return zc(t,e,r);let o=t.bufferViews[s.bufferView],n=e[o.buffer],a=s.componentType,c=wi[a],l=No[s.type],d=(o.byteOffset??0)+(s.byteOffset??0),h=Nc[a],u=l*h,m=o.byteStride??u,g=s.count;if(m===u){let w=new c(n,d,g*l);return i?w.slice():w}let f=new c(n),b=d/h,x=m/h,y=new c(g*l),v=0;for(let w=0;w<g;w++){let C=b+w*x;for(let D=0;D<l;D++)y[v++]=f[C+D]}return y}function zc(t,e,r){let i=t.accessors[r],s=i.sparse,o=i.componentType,n=wi[o],a=No[i.type],c=i.count*a,l=new n(c);if(i.bufferView!==void 0){let f=t.bufferViews[i.bufferView],b=(f.byteOffset??0)+(i.byteOffset??0);l.set(new n(e[f.buffer],b,c))}let d=t.bufferViews[s.indices.bufferView],h=wi[s.indices.componentType],u=new h(e[d.buffer],(d.byteOffset??0)+(s.indices.byteOffset??0),s.count),m=t.bufferViews[s.values.bufferView],g=new n(e[m.buffer],(m.byteOffset??0)+(s.values.byteOffset??0),s.count*a);if(a===3)for(let f=0;f<s.count;f++){let b=u[f]*3,x=f*3;l[b]=g[x],l[b+1]=g[x+1],l[b+2]=g[x+2]}else for(let f=0;f<s.count;f++){let b=u[f]*a,x=f*a;for(let y=0;y<a;y++)l[b+y]=g[x+y]}return l}var Uc={translation:Ar,rotation:ko,scale:Ar},Gc={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function Uo(t,e,r){t.animations&&t.animations.forEach((i,s)=>{let o=[];i.channels.forEach(a=>{let c=i.samplers[a.sampler],l=a.target,d=Hc(l,c,t,e);d&&o.push(d)});let n=i.name||`anim_${s}`;r.animations[n]=new mo({label:n,tracks:o})})}function zo(t,e,r){let i=Xe(t,e,r);if(i instanceof Float32Array)return i;let s=t.accessors[r],o=i,n=new Float32Array(o.length);if(s.normalized===!0){let a=Nr[s.componentType]??1;if(s.componentType===5120||s.componentType===5122)for(let c=0;c<o.length;c++){let l=o[c]*a;n[c]=l<-1?-1:l}else for(let c=0;c<o.length;c++)n[c]=o[c]*a}else n.set(o);return n}function Hc(t,e,r,i){let s=zo(r,i,e.input),o=zo(r,i,e.output),n=`${t.node.toString()}.${Gc[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=s.length>0?o.length/s.length:1,l=a==="CUBICSPLINE"?c/3:c;return new Ot({label:n,times:s,values:o,interpolation:a,valueSize:l})}return new(Uc[t.path]??Ar)({label:n,times:s,values:o,interpolation:a})}function Go(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let s=r.perspective;return{fov:s.yfov*fr,near:s.znear,far:s.zfar,mode:0}}let i=r.orthographic;return{orthographicSize:i.xmag,near:i.znear,far:i.zfar,mode:1}})}var tr={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var St={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var Ti={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var Ho=class extends Ct{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new Sr({});let e=[Ti,St,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[Ti,St];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(tr),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var qo={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function Ye(t){let e=Object.entries(t),r=e.filter(([,s])=>s.kind==="colour");class i{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(o){this._material=o,this._data=o.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=Ne.shared.setValue([dt(c[0]),dt(c[1]),dt(c[2])]).toNumber()}}}for(let[s,o]of e){let n;switch(o.kind){case"lane":{let{field:a,lane:c}=o;n={get(){return this._data[a][c]},set(l){let d=this._data[a];d[c]!==Math.fround(l)&&(d[c]=l,this._material.update())}};break}case"scalar":{let{field:a}=o;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[s]},set(a){let c=Ne.shared.setValue(a);this._tints[s]=c.toNumber(),ut(this._colours[s],0,c),this._material.update()}};break;case"texture":{let{slot:a}=o;n={get(){return this._material.textures[a]}},o.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(i.prototype,s,n)}return i}function mt(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var Ko=Ye({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var Wo="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",jo="normalize(gl_FrontFacing ? vNormal : -vNormal)";function $o(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${Wo}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${Wo};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${jo}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${jo};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[je,Gs]:[je],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var Xo=$o(!1),Yo=$o(!0);var Ci={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var Qo={name:"iridescence",requires:[je],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var qc=`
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
`;function Zo(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${qc}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var Di=Zo({name:"pbrLighting",requires:[je],preLighting:{gpu:`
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
`}});var zr={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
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
`}}};var Jo={name:"sheen",requires:[je],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var en={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var tn={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var rn={name:"transmission",requires:[tn],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var Kc=Ye({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),Wc=Ye({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),jc=Ye({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),$c=Ye({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),Xc=Ye({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),Yc=Ye({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),Ce=class extends Ct{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:i,transmission:s,clearcoat:o,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),s&&(this._passBit=this._passBit&~H.MATERIAL_PASS_MASK|H.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??Ns,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(qo)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(en)),i&&(c.iridescence=i.texture??i.thicknessTexture,this._featureBits.push(Qo)),s&&(c.transmission=s.texture,c.thickness=s.thicknessTexture,this._featureBits.push(rn)),o&&(c.clearcoat=o.texture,c.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(c.clearcoatNormal=o.normalTexture,this._featureBits.push(Yo)):this._featureBits.push(Xo)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(Jo)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(qs)):this._featureBits.push(Hs)),this._deriveLayoutFromBits([zr,St,...this._featureBits,...this.extraBits],c);let l=this.data;l.pbrParams[0]=t.metallic??0,l.pbrParams[1]=t.roughness??1,l.pbrParams[2]=t.occlusionStrength??1,l.pbrParams[3]=t.ior??1.5,l.normalScale=t.normalScale??1,l.transmissionVolume[2]=1e10;let d=l.attenuationColorIrid;if(ut(d,0,Ne.shared.setValue(16777215)),d[3]=1.3,e){let h=this.emissive=new Ko(this);h.color=e.color??16777215,h.strength=e.strength??1}if(r){let h=this.specular=new Kc(this);h.color=r.color??16777215,h.factor=r.factor??1}if(i){let h=this.iridescence=new Wc(this);h.factor=i.factor??1,h.ior=i.ior??1.3,h.thicknessMaximum=i.thicknessMaximum??400,h.thicknessMinimum=i.thicknessMinimum??0}if(s){let h=this.transmission=new jc(this);h.factor=s.factor??1,h.thickness=s.thickness??0,h.attenuationDistance=s.attenuationDistance??1e10,h.attenuationColor=s.attenuationColor??16777215}if(o){let h=this.clearcoat=new $c(this);h.factor=o.factor??1,h.roughness=o.roughness??0,h.normalScale=o.normalScale??1}if(n){let h=this.sheen=new Xc(this);h.color=n.color??16777215,h.roughness=n.roughness??0}if(a){let h=this.anisotropy=new Yc(this);h.strength=a.strength??1,h.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,i=this._descriptorByEnvKey[r];if(i)return i;let s=[zr,e],o=[zr,e];return t.environment!==null&&(s.push(Ci),o.push(Ci)),s.push(Di),o.push(Di),s.push(St),o.push(St),s.push(...this._featureBits),o.push(...this._featureBits),s.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(s.push(tr),o.push(tr)),i=new Sr({}),i.update({bitsGpu:s,bitsGl:o}),this._descriptorByEnvKey[r]=i,i}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:i,clearcoat:s,sheen:o,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&mt(t),specular:e&&mt(e),iridescence:r&&mt(r),transmission:i&&mt(i),clearcoat:s&&mt(s),sheen:o&&mt(o),anisotropy:n&&mt(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function Qc(t){let e=t.pbrMetallicRoughness,r=t.extensions,i=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let s of i){let o=s?.extensions?.KHR_texture_transform;if(o)return o}}var Ur=new Set;function _e(t,e,r){if(!e)return;let i=e.texCoord??0;if(i!==0){let o=`binding:${t}:${i}`;Ur.has(o)||(Ur.add(o),J(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${i}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let s=e.extensions?.KHR_texture_transform?.texCoord;if(s!==void 0&&s!==i){let o=`transform:${t}:${s}`;Ur.has(o)||(Ur.add(o),J(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${i}, transform=${s}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function Zc(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;_e("baseColorTexture",r?.baseColorTexture,e),_e("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),_e("normalTexture",t.normalTexture,e),_e("occlusionTexture",t.occlusionTexture,e),_e("emissiveTexture",t.emissiveTexture,e),_e("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),_e("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),_e("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),_e("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),_e("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),_e("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),_e("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),_e("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),_e("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),_e("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function Jc(t){let e=t.name??"<unnamed>";_e("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function sn(t){let[e,r]=t.offset??[0,0],[i,s]=t.scale??[1,1],o=t.rotation??0,n=Math.cos(o),a=Math.sin(o);return new _r(i*n,i*a,-s*a,s*n,e,r)}function on(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function ft(t){return[dt(t[0]),dt(t[1]),dt(t[2])]}function el(t,e){Jc(t);let r={alphaMode:on(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},i=t.pbrMetallicRoughness;i?.baseColorFactor!==void 0&&(r.baseColor=ft(i.baseColorFactor),r.alpha=i.baseColorFactor[3]),i?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[i.baseColorTexture.index]);let s=i?.baseColorTexture?.extensions?.KHR_texture_transform;return s&&(r.uvTransform=sn(s)),new Ho(r)}function tl(t,e){Zc(t);let r={alphaMode:on(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let h={color:ft(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(h.texture=e.textures[t.emissiveTexture.index]),r.emissive=h}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let h=t.pbrMetallicRoughness;h.baseColorFactor!==void 0&&(r.baseColor=ft(h.baseColorFactor),r.alpha=h.baseColorFactor[3]),h.metallicFactor!==void 0&&(r.metallic=h.metallicFactor),h.roughnessFactor!==void 0&&(r.roughness=h.roughnessFactor),h.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[h.baseColorTexture.index]),h.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[h.metallicRoughnessTexture.index])}let i=Qc(t);i&&(r.uvTransform=sn(i));let s=t.extensions?.KHR_materials_transmission;if(s){let h={factor:s.transmissionFactor??0};s.transmissionTexture&&(h.texture=e.textures[s.transmissionTexture.index]);let u=t.extensions?.KHR_materials_volume;u&&(h.thickness=u.thicknessFactor??0,h.attenuationDistance=u.attenuationDistance??1/0,h.attenuationColor=ft(u.attenuationColor??[1,1,1]),u.thicknessTexture&&(h.thicknessTexture=e.textures[u.thicknessTexture.index])),r.transmission=h,((h.factor??0)>0||h.texture!==void 0)&&r.alphaMode!=="opaque"&&(J(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let o=t.extensions?.KHR_materials_ior;o&&(r.ior=o.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let h={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},u=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.thicknessTexture=e.textures[m]),r.iridescence=h,u!==void 0&&m!==void 0&&u!==m&&J(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let h={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(h.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(h.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(h.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(h.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=h}let c=t.extensions?.KHR_materials_sheen;if(c){let h={color:ft(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},u=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.roughnessTexture=e.textures[m]),r.sheen=h,u!==void 0&&m!==void 0&&u!==m&&J(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=t.extensions?.KHR_materials_specular;if(l){let h={factor:l.specularFactor??1,color:ft(l.specularColorFactor??[1,1,1])},u=l.specularColorTexture?.index,m=l.specularTexture?.index;u!==void 0&&(h.colorTexture=e.textures[u]),m!==void 0&&(h.texture=e.textures[m]),r.specular=h,u!==void 0&&m!==void 0&&u!==m&&J(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let d=t.extensions?.KHR_materials_anisotropy;if(d){let h={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0},u=d.anisotropyTexture?.index;u!==void 0&&(h.texture=e.textures[u]),r.anisotropy=h}return new Ce(r)}function rl(t,e){return t.extensions?.KHR_materials_unlit?el(t,e):tl(t,e)}function nn(t,e){let r=t.materials??[];r.forEach((i,s)=>{let o=rl(i,e);o.label=i.name,e.materials[s]=o,i.name&&(e.material[i.name]=o)}),t.meshes?.some(i=>i.primitives.some(s=>s.material===void 0))&&(e.materials[r.length]=new Ce({metallic:1,roughness:1}))}var il={directional:0,point:1,spot:2};function an(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let i=r.spot?.outerConeAngle??Math.PI/4,s=r.spot?.innerConeAngle??0;return{name:r.name,color:ft(r.color??[1,1,1]),intensity:r.intensity,type:il[r.type],range:r.range??0,coneAngle:i*fr,penumbra:i>0?Math.max(0,Math.min(1,1-s/i)):0}}))}var Gr=5126,sl={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function ol(t,e,r){let i={},s=r.extensions?.KHR_draco_mesh_compression;if(s)Object.assign(i,await Lo(t,e,r,s));else{if(r.indices!==void 0){let a=Xe(t,e,r.indices);i.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=Fr[a];if(c){let l=r.attributes[a],d=Xe(t,e,l),h=t.accessors?.[l];if((c==="colors"||c==="colors1")&&h){i[c]=Er(d,h.type==="VEC3"?3:4);continue}i[c]=d}else We(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=nl(t,e,r.targets);a&&(i.morphTargets=a)}}let o=r.attributes.TEXCOORD_0;o!==void 0&&t.accessors&&(i.uvs=cn(i.uvs,t.accessors[o]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];i.positions=cn(i.positions,a);let{min:c,max:l}=a;if(c&&l){let d=a.normalized?Nr[a.componentType]:1;i.bounds3D=new we(new X(c[0]*d,c[1]*d,c[2]*d),new X(l[0]*d,l[1]*d,l[2]*d))}else if(a.componentType!==Gr)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return i.topology=sl[r.mode??4],new te(i)}function cn(t,e){return e.componentType===Gr||!ArrayBuffer.isView(t)?t:{buffer:new Yt({data:e.type==="VEC3"?Fs(t):t,usage:ze.VERTEX|ze.COPY_DST}),format:Vo(e)}}function nl(t,e,r){let i=[],s=0;for(let o=0;o<r.length;o++){let n=r[o].POSITION;if(n===void 0){J(`[@pixi/3d] morph target ${o} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==Gr){J(`[@pixi/3d] morph target ${o} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:Xe(t,e,n,!0)},l=r[o].NORMAL;if(l!==void 0){let d=t.accessors?.[l];d&&d.componentType!==Gr?J(`[@pixi/3d] morph target ${o} has non-float NORMAL deltas; morphing positions only.`):(c.normals=Xe(t,e,l,!0),s++)}i.push(c)}if(s>0&&s<i.length){J("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let o of i)o.normals=void 0}return i.length>0?i:void 0}async function ln(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(i,s)=>{let o=await Promise.all(i.primitives.map(a=>ol(t,e,a))),n=o[0]?.morphTargetCount??0;for(let a=1;a<o.length;a++)o[a].morphTargetCount!==n&&J(`[@pixi/3d] mesh ${s} primitive ${a} has ${o[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[s]=o,i.name&&o.length>0&&(r.geometry[i.name]=o[0])}))}function hn(t,e){t.nodes&&(e.nodes=t.nodes.map((r,i)=>{let s=r.children??[],o={label:r.name||`node_${i}`,children:s};if(r.matrix&&r.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),al(r.matrix,o.position,o.rotation,o.scale)):(r.translation&&(o.position=new Float32Array(r.translation)),r.scale&&(o.scale=new Float32Array(r.scale)),r.rotation&&(o.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(o.camera=r.camera),r.mesh!==void 0){o.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;o.materials=n.primitives.map(l=>l.material??a);let c=r.weights??n.weights;c&&(o.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(o.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(o.visible=!1)),r.skin!==void 0&&(o.skin=r.skin),o}))}function al(t,e,r,i){let s=t,o=Math.sqrt(s[0]*s[0]+s[1]*s[1]+s[2]*s[2]),n=Math.sqrt(s[4]*s[4]+s[5]*s[5]+s[6]*s[6]),a=Math.sqrt(s[8]*s[8]+s[9]*s[9]+s[10]*s[10]);s[0]*(s[5]*s[10]-s[9]*s[6])-s[4]*(s[1]*s[10]-s[9]*s[2])+s[8]*(s[1]*s[6]-s[5]*s[2])<0&&(o=-o),e[0]=s[12],e[1]=s[13],e[2]=s[14];let c=1/o,l=1/n,d=1/a,h=s[0]*c,u=s[1]*c,m=s[2]*c,g=s[4]*l,f=s[5]*l,b=s[6]*l,x=s[8]*d,y=s[9]*d,v=s[10]*d,w=h+f+v;if(w>0){let C=.5/Math.sqrt(w+1);r[3]=.25/C,r[0]=(b-y)*C,r[1]=(x-m)*C,r[2]=(u-g)*C}else if(h>f&&h>v){let C=2*Math.sqrt(1+h-f-v);r[3]=(b-y)/C,r[0]=.25*C,r[1]=(g+u)/C,r[2]=(x+m)/C}else if(f>v){let C=2*Math.sqrt(1+f-h-v);r[3]=(x-m)/C,r[0]=(g+u)/C,r[1]=.25*C,r[2]=(y+b)/C}else{let C=2*Math.sqrt(1+v-h-f);r[3]=(u-g)/C,r[0]=(x+m)/C,r[1]=(y+b)/C,r[2]=.25*C}i[0]=o,i[1]=n,i[2]=a}function dn(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var pt=new ee,cl=new ee,ll=new ee,rr=new X,ir=new lt,Si=new X,hl=new X(1,1,1),dl=1e-6;function mn(t,e,r){if(!t.skins){r.skins=[];return}let i=ml(t.nodes),s=new Map,o=[],n=[],a=t.skins.map(d=>({skinRaw:d,parentNode:fl(d.joints,i),nodes:[]})),c=d=>{if(d.nodes=gl(d.skinRaw.joints,d.parentNode,i),!!r.nodes)for(let h of d.nodes){if(fn(t.nodes,h,s))continue;let u=r.nodes[h];u&&(u.isJoint=!0)}};a.forEach(c);let l=!0;for(;l;){l=!1;for(let d of a){let h=pl(d.parentNode,i,t.nodes,r.nodes);h!==d.parentNode&&(d.parentNode=h,c(d),l=!0)}}for(let{skinRaw:d,parentNode:h,nodes:u}of a){let m=Xe(t,e,d.inverseBindMatrices),g=d.joints,f=new Map;u.forEach((D,L)=>f.set(D,L));let b=u.length,x=new Int16Array(b),y=new Int32Array(b);for(let D=0;D<b;D++){let L=u[D],F=i[L];y[D]=L;let _=f.get(F);x[D]=_!==void 0?_:-1}let v=new Int16Array(g.length);for(let D=0;D<g.length;D++)v[D]=f.get(g[D]);let w=u.map(D=>t.nodes?.[D]?.name||`node_${D}`),C=o.findIndex(D=>un(D.skeletonNodes,y)&&un(D.inverseBindMatrices,m));if(C!==-1){n.push(C);continue}n.push(o.length),o.push({name:d.name,inverseBindMatrices:m,skeletonParent:x,skeletonNodes:y,skeletonJoints:v,skeletonLabels:w,parentNode:h,bindShapeMatrix:ul(g[0],h,i,r.nodes,m)})}if(r.skins=o,r.nodes)for(let d of r.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function ul(t,e,r,i,s){if(t===void 0||!i)return;pt.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let l=i[c];l&&(l.position?rr.fromArray(l.position):rr.set(0,0,0),l.rotation?ir.fromArray(l.rotation):ir.set(0,0,0,1),pt.premultiply(cl.compose(rr,ir,l.scale?Si.fromArray(l.scale):hl)))}pt.multiply(ll.fromArray(s));let o=pt.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(o[c]-(c%5===0?1:0))<dl;if(n)return;let a=pt.determinant();if(!(a===0||!Number.isFinite(a)))return pt.decompose(rr,ir,Si),pt.compose(rr,ir,Si),new Float32Array(pt.elements)}function un(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function ml(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,i)=>{r.children?.forEach(s=>{e[s]=i})}),e}function fn(t,e,r){let i=r.get(e);if(i!==void 0)return i;r.set(e,!1);let s=t?.[e],o=s?.mesh!==void 0;if(!o&&s?.children){for(let n of s.children)if(fn(t,n,r)){o=!0;break}}return r.set(e,o),o}function fl(t,e){let r=new Set(t),i;for(let s of t){let o=e[s];if(r.has(o))continue;let n=[];for(let a=o;a!==-1;a=e[a])n.push(a);if(i=i?i.filter(a=>n.includes(a)):n,!i.length)return-1}return i?.[0]??-1}function pl(t,e,r,i){let s=t;for(let o=t;o!==-1;o=e[o]){let n=r?.[o];(n?.mesh!==void 0&&n.skin!==void 0||i?.[o]?.isJoint)&&(s=e[o])}return s}function gl(t,e,r){let i=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!i.has(a);)i.add(a),a=r[a]}let s=new Map,o=n=>{if(s.has(n))return s.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return s.set(n,a),a};return Array.from(i).sort((n,a)=>o(n)-o(a))}var _l={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function gn(t,e,r){t.textures&&t.textures.forEach((i,s)=>{let o=e[i.source],n={..._l,...t.samplers?.[i.sampler]},a=o.source.style;a.addressModeU=pn(n.wrapS),a.addressModeV=pn(n.wrapT),a.magFilter=xl(n.magFilter),a.minFilter=yl(n.minFilter),o.source.autoGenerateMipmaps=!(o.source instanceof Dr)&&vl(n.minFilter),r.textures[s]=o,i.name&&(r.texture[i.name]=o)})}function pn(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function xl(t){return t===9728?"nearest":"linear"}function yl(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function vl(t){return t!==9728&&t!==9729}async function Hr(t,e=[],r=[]){let i={};hn(t,i),dn(t,i),an(t,i),Go(t,i);let s=new Vr(i);return Uo(t,e,s),mn(t,e,i),gn(t,r,s),await ln(t,e,s),nn(t,s),s}function _n(t){let e=new DataView(t),r=e.getUint32(0,!0),i=e.getUint32(4,!0),s=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(i<2)throw new Error(`Unsupported GLB version: ${i}`);let o,n=[],a=12;for(;a<s;){let c=e.getUint32(a,!0),l=e.getUint32(a+4,!0);if(a+=8,l===1313821514){let d=new TextDecoder().decode(new Uint8Array(t,a,c));o=JSON.parse(d)}else if(l===5130562){let d=t.slice(a,a+c);n.push(d)}a+=c}if(!o)throw new Error("GLB file contains no JSON chunk");return{json:o,buffers:n}}var xn;xr.register({clear:()=>{xn=void 0}});async function qr(t,e,r,i){let s=t.images??[],o=[],n=[],a=Array.from(await wl(t,i),async([l,d])=>{let h=s[l];if(h.uri){let u=h.uri.startsWith("data:")?h.uri:e+h.uri;o.push(u),n[l]=await i.load({src:u,parser:d})}else if(h.bufferView!==void 0){let u=await Tl(h.bufferView,h.mimeType,t,await r);o.push(u);try{n[l]=await i.load({src:u,parser:d})}finally{URL.revokeObjectURL(u)}}}),c=(await Promise.allSettled([...a,r])).find(l=>l.status==="rejected");if(c)throw await i.unload(o),c.reason;return{textures:n,urls:o}}var bl=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function wl(t,e){let r=new Map,i=t.textures??[],s={KHR_texture_basisu:e.parsers.some(o=>o.id==="ktx2"),EXT_texture_avif:i.some(o=>o.extensions?.EXT_texture_avif)&&await(xn??=Ts.test()),EXT_texture_webp:!0};return i.forEach((o,n)=>{let a=o.extensions??{},c=bl.find(({name:l})=>s[l]&&a[l]);if(c)o.source=a[c.name].source,r.set(o.source,c.parser);else if(o.source!==void 0)r.set(o.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function Tl(t,e,r,i){let s=r.bufferViews[t],o=i[s.buffer],n=new Blob([new Uint8Array(o,s.byteOffset||0,s.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var yn={extension:{type:Ve.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return Cr(t,"model/gltf-binary")||ct(t,".glb")},async load(t,e,r){let i=await(await fetch(t)).arrayBuffer(),s=t.substring(0,t.lastIndexOf("/")+1),{json:o,buffers:n}=_n(i);Cl(o.buffers??[],n),await Or(o,n);let a=await qr(o,s,n,r),c=await Hr(o,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let i of t.materials)i.destroy();await r.unload(t._imageUrls),t.destroy()}};function Cl(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||J(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var vn={extension:{type:Ve.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return Cr(t,"model/gltf+json")||ct(t,".gltf")},async load(t,e,r){let i=await(await fetch(t)).json(),s=t.substring(0,t.lastIndexOf("/")+1),o=(i.buffers||[]).map(async l=>{if(l.uri){if(l.uri.startsWith("data:"))return await(await fetch(l.uri)).arrayBuffer();let d=s+l.uri;return await(await fetch(d)).arrayBuffer()}if(l.extensions?.EXT_meshopt_compression?.fallback===!0||l.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(o).then(async l=>(await Or(i,l),l)),a=await qr(i,s,n,r),c=await Hr(i,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let i of t.materials)i.destroy();await r.unload(t._imageUrls),t.destroy()}};var wn=new Float32Array(1),Dl=new Uint32Array(wn.buffer);function Ii(t,e){if(!(t>0))return 0;wn[0]=Math.min(t,Xs);let r=Dl[0],i=(r>>>23&255)-112;if(i<=0)return 0;let s=23-e;return(i<<e|r>>>s&(1<<e)-1)+(r>>>s-1&1)}function Sl(t,e,r,i){switch(t){case 0:i[0]=1,i[1]=-r,i[2]=-e;break;case 1:i[0]=-1,i[1]=-r,i[2]=e;break;case 2:i[0]=e,i[1]=1,i[2]=r;break;case 3:i[0]=e,i[1]=-1,i[2]=-r;break;case 4:i[0]=e,i[1]=-r,i[2]=1;break;default:i[0]=-e,i[1]=-r,i[2]=-1}}function Il(t,e){let r=e>>1;for(let i=0;i<r;i++)for(let s=0;s<r;s++){let o=(i*2*e+s*2)*3,n=o+e*3,a=(i*r+s)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[o+c]+t[o+3+c]+t[n+c]+t[n+3+c])}}function bn(t,e){let r=new Uint32Array(e);for(let i=0;i<e;i++)r[i]=(Ii(t[i*3],6)|Ii(t[i*3+1],6)<<11|Ii(t[i*3+2],5)<<22)>>>0;return r}function Tn(t,e,r){let{width:i,height:s,data:o}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let f=0;f<6;f++){for(let x=0;x<e;x++){let y=(x+.5)/e*2-1;for(let v=0;v<e;v++){let w=(v+.5)/e*2-1;Sl(f,w,y,n);let C=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),D=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*i-.5,L=(.5-Math.asin(n[1]/C)/Math.PI)*s-.5,F=Math.floor(D),_=Math.max(0,Math.floor(L)),S=D-F,M=Math.min(1,Math.max(0,L-_)),V=(F%i+i)%i,O=(V+1)%i,Q=Math.min(_,s-1)*i,N=Math.min(_+1,s-1)*i,B=(x*e+v)*3;for(let k=0;k<3;k++){let G=o[(Q+V)*3+k]*(1-S)+o[(Q+O)*3+k]*S,j=o[(N+V)*3+k]*(1-S)+o[(N+O)*3+k]*S;a[B+k]=G*(1-M)+j*M}}}let b=[bn(a,e*e)];for(let x=e;x>1;x>>=1)Il(a,x),b.push(bn(a,(x>>1)**2));c.push(new Dr({resource:b,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[l,d,h,u,m,g]=c;return Ke.from({faces:{right:l,left:d,top:h,bottom:u,front:m,back:g},label:r,mipLevelCount:l.mipLevelCount})}var Pl=new TextDecoder("latin1");function Cn(t){let e=new Uint8Array(t),r=0,i=()=>{let h=r;for(;r<e.length&&e[r]!==10;)r++;let u=Pl.decode(e.subarray(h,r));return r++,u};for(let h=i();h!=="";h=i())if(h.startsWith("FORMAT=")&&h!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${h.slice(7)}"; only 32-bit_rle_rgbe is read.`);let s=/^-Y (\d+) \+X (\d+)$/.exec(i().trim());if(!s)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let o=Number(s[1]),n=Number(s[2]),a=new Float32Array(n*o*3),c=new Uint8Array(n*4),l=n>=8&&n<32768,d=new Float64Array(256);for(let h=1;h<256;h++)d[h]=2**(h-136);for(let h=0;h<o;h++){if(l&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let g=0;for(;g<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let f=e[r++];if(f>128){f-=128;let b=e[r++];for(let x=0;x<f;x++)c[g++*4+m]=b}else for(let b=0;b<f;b++)c[g++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let u=h*n*3;for(let m=0;m<n;m++){let g=d[c[m*4+3]];a[u]=(c[m*4]+.5)*g,a[u+1]=(c[m*4+1]+.5)*g,a[u+2]=(c[m*4+2]+.5)*g,u+=3}}return{width:n,height:o,data:a}}function Bl(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var Dn={extension:{type:Ve.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return ct(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let i=Cn(await r.arrayBuffer()),s=e?.data?.faceSize??Bl(i.width);return Tn(i,s,wr.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var Sn=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:i}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=i.stride,this.offset=e*i.stride,this.fields=i.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let i=this._baseIndex+t;this._store.markDirtyRange(i,i+e-1)}destroy(){this._store=null}};var In=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,i=r.items;if(!(t>=0&&e>=0&&t+e<=i.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${i.length} slots).`);if(e===0)return;let s=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(s,s+e-1),r.storeBuffer.writesSpheres)for(let o=t,n=t+e;o<n;o++)r._writeSlotSphere(o)}destroy(){this._batch=null}};var Pn=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var Bn=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var Kr=0;function kn(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,i=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,i}var kl={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},Mn=0,Rn=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++Mn;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)Et.prototype.unload.call(r);else kn(t),Kr++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new Pn;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let i=0;i<r.length;i++)this._capture(r[i],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)Zt.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let i=t.captures,s=e.buffers;for(let n=0;n<s.length;n++){let a=this._capture(s[n],e,!0);a&&i.push(a)}if(!r)return;let o=r._textures;for(let n=0;n<o.length;n++){if(Zt.has(o[n]))continue;let a=this._capture(o[n].source,null,!0);a&&i.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,i=!1;for(let o=this.bodyCount;o<this.count&&!i;o++){let n=this.commands[o];i=n!==t&&n.geometry===r&&n.captures.length>0}let s=i||r._captureTick===this.captureTick;for(let o=0;o<e.length;o++){let n=e[o];if(--n.tailOwners>0||n.generation===this.captureTick){if(!s&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==Kr&&(t._lastTextureDirtyId=Kr,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof Pr)return;let i=r?-1:this.captureTick,s=this._captures.get(t);return s===void 0?(s=new Bn(t,i,e),this._captures.set(t,s),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&s.generation!==i&&(s.generation=i,s.geometries&&(s.geometries.length=0)),e&&s.geometries&&!s.geometries.includes(e)&&s.geometries.push(e)),r&&s.tailOwners++,s}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),kn(t)&&Kr++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++Mn,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let i=e.drawCalls,{bindGroup:s}=r,o=kl;for(let n=0;n<this.count;n++){let a=n*5,c=i[a+1];if(c===0||i[a]===0)continue;let l=this.commands[n];l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=s,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),o.geometry=l.geometry,o.shader=l.shader,o.state=l.state,o.topology=l.topology,o.size=i[a],o.instanceCount=c,o.start=i[a+2],o.baseVertex=i[a+3],o.firstInstance=i[a+4],t.draw(o)}o.geometry=null,o.shader=null,o.state=null}replay(t,e,r,i,s=0,o=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=i;for(let c=s;c<o;c++){let l=this.commands[c];if(l.dead){l.leftOut=!0;continue}l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=a,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),t.drawIndirect({geometry:l.geometry,shader:l.shader,state:l.state,topology:l.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var Ml=/^[A-Za-z][A-Za-z0-9_]*$/,An=["vec4<f32>","vec4<u32>","vec4<i32>"];function Fn(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!Ml.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!An.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${An.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let i=Us(r),s=new Uint32Array(i.size/4),o=new Float32Array(s.buffer),n={};for(let a of i.elements){let c=a.offset/4,{type:l,value:d}=t[a.name],h=l==="vec4<f32>"?o:s;n[a.name]=c;for(let u=0;u<4;u++)h[c+u]=d[u]}return{struct:r,offsets:n,stride:s.length,defaults:s,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var Rl=()=>{},En=class extends Ys{layout;constructor(t,e,r){let i=Fn(t),s=e+r;super({stride:i.stride,initialSize:s,indexKey:"_instanceStoreIndex",copier:Rl}),this.layout=i,this.allocateBlock({_instanceStoreIndex:-1},s);let{defaults:o,stride:n}=i,a=this.u32Data;for(let c=e;c<s;c++)a.set(o,c*n)}};var Ln=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let i=this.count++;i>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[i]=e,this._sortKeys[i]=r,this._uidToLocal.set(t,i),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],i=--this.count;if(e!==i){let s=this.renderableIndices[i],o=this._sortKeys[i],n=this._getUidAtLocal(i);this.renderableIndices[e]=s,this._sortKeys[e]=o,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let i=this.renderableIndices[r];this._setChange(i,1),this._markPending(t,i)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let i=this.items,s=this._sortKeys,o=this.renderableIndices;for(let n=0;n<e;n++)s[n]=t(i[o[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,i=this.renderableIndices,s=this.indices,o=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];s[n]=i[a],o[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,i=this.indices,s=this._sortedKeys;for(let a=0;a<e;a++)s[a]=t(r[i[a]]);let o=e*32,n=0;for(let a=1;a<e;a++){let c=s[a];if(s[a-1]<=c)continue;let l=i[a],d=a-1;do s[d+1]=s[d],i[d+1]=i[d],d--;while(d>=0&&s[d]>c);if(s[d+1]=c,i[d+1]=l,n+=a-1-d,n>o)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let i=this._changes,s=this._localIndices,o=0;for(let g=0;g<this._pendingCount;g++){let f=this._uidToLocal.get(this._pending[g]);if(f===void 0)continue;let b=r[f];(i[b]&2)!==0&&(i[b]&=-3,s[o++]=f)}o>1&&s.subarray(0,o).sort((g,f)=>e[g]-e[f]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,d=this._mergeKeys,h=0,u=0,m=0;for(;;){for(;h<c&&(i[n[h]]&1)!==0;)h++;if(h<c&&(u===o||a[h]<=e[s[u]]))l[m]=n[h],d[m++]=a[h++];else if(u<o){let g=s[u++];l[m]=r[g],d[m++]=e[g]}else break}return m!==t?!1:(this.indices=l,this._mergeIndices=n,this._sortedKeys=d,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,i=r[t];return(i&e)!==0?!1:(r[t]=i|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var Pi=new Uint32Array(0),Bi=new Uint32Array(0),Wr=-1,On=-2,ki=64,Al=60;function Vn(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var Nn=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new Rn;drawData=new Js;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new Ln(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new eo(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<Al))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,i=this.records,s=this.view.count,o=e+ki;this._memberCounts.length<o&&(this._memberCounts=new Uint32Array(o*2),this._left=new Uint8Array(o*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(Wr);for(let c=0;c<e;c++){let l=r[c*5+4],d=c+1<e?r[(c+1)*5+4]:s;n[c]=d-l;for(let h=l;h<d;h++){let u=i[h];u>=a.length&&(a=this._growRows(u+1)),a[u]=c}}this._recordCount=s,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(Wr);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=Wr,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let i=this.commandList;return r>=i.bodyCount?i.releaseTail(i.commands[r]):++this._deadCount*2>i.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,i=this._joining,s=this._rowCommand,o=this._firstEdited,n=0;for(let _=0;_<this._joiningCount;_++){let S=e[i[_]];if(!S||(S._lastRenderPass&r)===0)continue;let M=S._storeIndex;if(M>=s.length&&(s=this._growRows(M+1)),s[M]!==Wr)continue;let V=S._passCache[r];if(!V)return!1;let O=this._find(S,V);if(O<0&&(O=this._record(S,V),O<0))return!1;this._memberCounts[O]++===0&&O<this.commandList.bodyCount&&this._deadCount--,s[M]=On-O,i[n++]=M,O<o&&(o=O)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,l=this._memberCounts,d=a.count;for(;a.count>c&&l[a.count-1]===0;)a.count--;let h=a.count;if(o===1/0)return!0;o>h&&(o=h);let u=t.count;Pi.length<u&&(Pi=new Uint32Array(Math.ceil(u*1.5))),Bi.length<h&&(Bi=new Uint32Array(h*2));let m=Pi,g=Bi,f=this.records,b=this._recordCount,x=a.commands,y=this.drawData.drawCalls,v=this._left,w=y[o*5+4],C=w,D=!1;for(let _=o;_<h;_++){let S=x[_],M=l[_],V=y[_*5+4],O=_+1<d?y[(_+1)*5+4]:b;if(y[_*5+4]=C,y[_*5+1]=M,v[_]===0)for(let Q=V;Q<O;Q++)m[C++]=f[Q];else{v[_]=0;for(let Q=V;Q<O;Q++){let N=f[Q];s[N]>=0&&(m[C++]=N)}}g[_]=C,C=y[_*5+4]+M,S.leftOut&&M>0&&_<c&&(D=!0,S.leftOut=!1),S.dead=M===0}if(C!==u)return!1;for(let _=0;_<n;_++){let S=i[_],M=On-s[S];s[S]=M,m[g[M]++]=S}let L=m.subarray(w,u),F=this.glData;if(F.indexStaging){let _=F.indexTexture;_.ensureCapacity(u),f.length<_.data.length&&(F.indexStaging=new Uint32Array(_.data.length),F.indexStaging.set(f.subarray(0,w))),F.indexStaging.set(L,w),F.lastVisibilityDirtyId=-1}else{if(u>w){let _=this.gpuData.instanceBuffer,S=_.ensureSize(u);S!==f&&S.set(f.subarray(0,w)),S.set(L,w),_.upload(u,S!==f?0:w)}D&&this.gpuData.bundleDirtyId++}return this._recordCount=u,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,i=r.length-1,s=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let o=Vn(e.batchKey,s)&i;;o=o+1&i){let n=r[o];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+ki)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,i=this.commandList.commands[t],s=Vn(i.batchKey,i.textureSetId)&r;for(;e[s]!==0;)s=s+1&r;e[s]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let i=this.commandList,s=i.commands[t];if(r.batchKey!==s.batchKey||t>=i.bodyCount&&this._memberCounts[t]===0)return!1;let o=e.geometry._geometryAtlasAllocation;if(s.geometry!==(o?o.atlas.geometry:e.geometry))return!1;if(o){let a=this.drawData.drawCalls;if(a[t*5]!==o.indexCount||a[t*5+2]!==o.firstIndex)return!1}let n=s.batchBindGroup;return n?s.merged?s.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,i=r.commands,s=r.bodyCount;for(;s<r.count&&this._memberCounts[s]>0;)s++;if(s===r.count){if(s-r.bodyCount===ki)return-1;r.next(),this._memberCounts[s]=0,this.drawData.ensureCapacity(s+1)[s*5+4]=this._recordCount}let o=this.glData.indexStaging!==null,n=i[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:t.geometry,d=i[s];r.captureTail(d,l,n?a:null),d.geometry=l,d.shader=e.shader,d.globalBindGroup=i[0].globalBindGroup,d.batchBindGroup=n?o?a._getMergedBindGroup():a._getBindGroup():void 0,d.state=Ps(e.batchKey,e.state),d.topology=e.topology,d.batchKey=e.batchKey,d.textureSetId=n?a._textureSetId:0,d.merged=n&&o,d.dead=!1,d.leftOut=!1;let h=this.drawData.drawCalls;return h[s*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,h[s*5+2]=c?c.firstIndex:0,h[s*5+3]=c&&!o?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(s),this._quietFrames=0,s}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var Fl=new Float32Array(4),zn=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new de,e=this._batch.storeBuffer,r=e.boundingSpheres,i=this._storeIndex*4;if(!e.writesSpheres||r===null){let s=this.geometry;if(s===void 0)return t.makeEmpty();r=Fl,i=0,Qs(r,0,e.data,this._storeIndex*24,s,0)}return t.center.set(r[i],r[i+1],r[i+2]),t.radius=r[i+3],t}destroy(){this._batch=null}};var El=0,Un=new ee,Ll={worldTransform:Un,_worldVisible:1},jr=class{uid=++El;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??Ll,this.storeBuffer=new Zs;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,i={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(i,r);let s=[],o=new Uint32Array(r);for(let n=0;n<r;n++)s.push(new zn(n,this._baseIndex+n,this)),o[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=s,this._dirtyIndices=o,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new En(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(Un)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,i=t.elements64,s=e*12;r[s]=i[0],r[s+1]=i[1],r[s+2]=i[2],r[s+3]=i[3],r[s+4]=i[4],r[s+5]=i[5],r[s+6]=i[6],r[s+7]=i[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,i=this.storeBuffer.fl64Data,s=e.elements64,o=r*12;i[o]=s[0],i[o+1]=s[1],i[o+2]=s[2],i[o+3]=s[3],i[o+4]=s[4],i[o+5]=s[5],i[o+6]=s[6],i[o+7]=s[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let i=this._baseIndex+t;e.writeBoundingSphere(i,e.data,i*24,r,0)}get matrices(){return this._matrices??=new In(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new Sn(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,i,s,o){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let u=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${u}`)}let{layout:c}=n,l=this._baseIndex+t,d=l*c.stride+a,h=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;h[d]=r,h[d+1]=i,h[d+2]=s,h[d+3]=o,n.markDirty(l)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let i=this._baseIndex+t;this.storeBuffer.u32Data[i*24+17]=e._materialIndex,this.storeBuffer.markDirty(i)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],i=e?1:0;r._worldVisible!==i&&(r._worldVisible=i,this.storeBuffer.writeVisibility(this._baseIndex+t,i),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],i=r._lastRenderPass,s=e&~i,o=i&~e,n=o;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=s;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new Nn({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,s|o&&(this._editsPending=!0),s&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let i=0;i<r.length;i++){let s=r[i];if(s===null)continue;let o=s._storeIndex,n=s.geometry;o<0||n===void 0||t.writeBoundingSphere(o,e,o*24,n,s._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var Gn=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(pi(e*12))}get buffer(){return this._buffer??=new Pr({data:this.data,usage:ze.STORAGE|ze.COPY_DST|ze.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new vs({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=gi(this.data.length);return this._textureSource=new ms({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new Z({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&zs(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=pi(r);let i=new Float32Array(r);if(i.set(this.data),this.data=i,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:s,height:o}=gi(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==s||this._textureSource.height!==o)&&this._textureSource.resize(s,o),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var Hn=.01,qn=t=>t>0?t*t:0,Kn=t=>{let e=t>Hn?t:Hn,r=e*e;return r*r},Wn=(t,e,r)=>{let i=-r[8],s=-r[9],o=-r[10],n=1/Math.sqrt(i*i+s*s+o*o);t[e+8]=i*n,t[e+9]=s*n,t[e+10]=o*n},Ol=(t,e,r)=>{let i=t.worldTransform.elements;if(e[r]=i[12],e[r+1]=i[13],e[r+2]=i[14],ut(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,Wn(e,r,i);else if(t.type==="point"){e[r+3]=1;let s=t;e[r+7]=qn(s.range),e[r+15]=Kn(s.radius)}else if(t.type==="spot"){e[r+3]=2;let s=t;e[r+7]=qn(s.range),e[r+15]=Kn(s.radius),Wn(e,r,i);let o=s.coneAngle*pr;e[r+11]=Math.cos(o),e[r+12]=Math.cos(o*(1-s.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=so(t)},jn=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Ol(t,this.data,this._count*16),this._count++}};var $n={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function Xn(t,e,r){let i,s=1/0;if(r.type===qe.WEBGPU){let n=r.gpu.device.limits;i=n.maxColorAttachments,s=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;i=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>i)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${i}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let o=0;for(let n=0;n<e.length;n++){let a=$n[e[n].format];a&&(o=Math.ceil(o/a[1])*a[1]+a[0])}if(o>s){let n=e.map((a,c)=>{let{label:l,format:d}=a;return`${l??`attachment ${c}`} (${d}, ${$n[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${o} bytes per pixel for its colour textures, over WebGPU's limit of ${s}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var Yn=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var Qn=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new ys(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var $r="depth24plus-stencil8",Vl=new At,Nl={target:null,flipY:!1,frame:null},Mi={},Ri=[{texture:Z.EMPTY.source}],Ai={texture:Z.EMPTY.source},Xr={target:null,viewport:new At,colorSource:null,depthSource:null};function Fi(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var Zn=class{_resources=[];_passes=[];_builder;_renderTargetCache=new Qn;_defaultCacheKey={colors:[{texture:Z.EMPTY.source}],depth:{texture:Z.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&er(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:at.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){Bs(r);let i=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:i}),r.clearValue&&(this._clearValueById[i._id]=r.clearValue)}}this._builder=new Yn(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&ks(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},i={width:0,height:0,format:$r,label:"cameraTargetDepth"},s=o=>{let{frame:n,source:a}=t.renderTexture;return o.width=Math.max(1,Math.round(n.width*a.resolution)),o.height=Math.max(1,Math.round(n.height*a.resolution)),o};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,s(r))),depth:this._createTransient("depth",()=>(i.antialias=t.renderTexture.source.antialias,s(i))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,i=this._resources[(r?.color??this.sceneColor)._id],s=this._resources[(r?.depth??this.sceneDepth)._id],o=this._liveSource(i,e),n=this._liveSource(s,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==o||a.depthSource!==n){o&&(Ri[0].texture=o),n&&(Ai.texture=n),Mi.colors=o?Ri:void 0,Mi.depth=n?Ai:void 0;let l=this._renderTargetCache.get(Mi);Ri[0].texture=Z.EMPTY.source,Ai.texture=Z.EMPTY.source,a===null?(a={target:l,viewport:new At,colorSource:o,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=l,a.colorSource=o,a.depthSource=n)}let c=(i.kind==="transient"?i.texture:null)??(s.kind==="transient"?s.texture:null);return c?Fi(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let i=vr.getOptimalSize(t,e);r.x=t/i.width,r.y=e/i.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,i){let s=r.defaultTarget.colorTexture.source.resolution,o=t.width??r.viewport.width/s,n=t.height??r.viewport.height/s;return i.width=Math.max(1,Math.round(o*e)),i.height=Math.max(1,Math.round(n*e)),i}_describe(t,e){let r=t==="depth",i=e.scaleMode??(r?"nearest":void 0),s={width:0,height:0,format:$r,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return i&&(s.scaleMode=i),e.antialias&&(s.antialias=!0),o=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,o,s),s.format=e.format??(r?$r:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),s}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let i=0;i<this._passes.length;i++){let s=this._passes[i];s.dependsOn.length=0,s.isAnchored=s.record.hasSideEffect,s.attachments=null,s.colorHandles.length=0,s.depthHandle=null,s.sampleAccesses.length=0,s.lastSampleSourceUids.length=0,s.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let i=0;i<this._passes.length;i++){let s=this._passes[i],o=s.record.accesses,n=!1,a=!1;for(let l=0;l<o.length;l++){let d=o[l],h=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let u=t[h]??(t[h]=[]),m=u[u.length-1];m&&m!==s&&!s.dependsOn.includes(m)&&s.dependsOn.push(m),u.push(s),(this._resources[h].kind==="imported"||this._cameraTargetColors.has(h))&&(s.isAnchored=!0)}else{for(let m=0;m<o.length;m++){let g=o[m];if(m!==l&&(g.mode==="write_attachment"||g.mode==="produce")&&g.handle._id===h)throw new Error(`RenderGraph.compile: pass "${s.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${h}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let u=t[h];if(u)for(let m=0;m<u.length;m++){let g=u[m];g!==s&&!s.dependsOn.includes(g)&&s.dependsOn.push(g)}d.mode==="sample"&&(s.sampleAccesses.push(d),s.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[h].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?s.colorHandles.push(d.handle):s.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,s.depthHandle=d.handle,a=!0;else continue;this._resources[h].kind==="transient"&&(e[h]??=s)}if(!n)continue;let c={};if(s.colorHandles.length>0){let l=[];for(let d=0;d<s.colorHandles.length;d++)l.push({texture:Z.EMPTY.source});c.colors=l}s.depthHandle!==null&&(c.depth={texture:Z.EMPTY.source},a&&(c.depthReadOnly=!0)),s.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let i=0;i<this._passes.length;i++){let s=this._passes[i];for(let o=0;o<s.sampleAccesses.length;o++){let n=s.sampleAccesses[o],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${s.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let g=this._passes[m];(g.pass.condition?.(t)??!0)&&(g.candidateTick=e,r.push(g))}if(r.length===0)return;let i=this._resolveStack;i.length=0;for(let m=0;m<r.length;m++){let g=r[m];g.isAnchored&&(g.neededTick=e,i.push(g))}for(;i.length>0;){let m=i.pop().dependsOn;for(let g=0;g<m.length;g++){let f=m[g];f.candidateTick!==e||f.neededTick===e||(f.neededTick=e,i.push(f))}}for(let m=0;m<this._passes.length;m++){let g=this._passes[m];g.neededTick===e&&this._activePasses.push(g)}let s=this._activePasses.length;for(;this._acquireAt.length<s;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<s;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let o=this._resources.length;this._firstUseByResId.length<o&&(this._firstUseByResId=new Int32Array(o),this._lastUseByResId=new Int32Array(o),this._firstWriterByResId=new Int32Array(o),this._lastWriterByResId=new Int32Array(o),this._lastWrittenHandleByResId.length=o,this._depthResolvedAtByResId=new Int32Array(o));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,d=this._lastWrittenHandleByResId,h=this._depthResolvedAtByResId;n.fill(-1,0,o),a.fill(-1,0,o),c.fill(-1,0,o),l.fill(-1,0,o),h.fill(-1,0,o);for(let m=0;m<s;m++){let g=this._activePasses[m].record.accesses;for(let f=0;f<g.length;f++){let b=g[f],x=b.handle._id,y=this._resources[x];if(y.kind==="transient"&&(n[x]===-1&&(n[x]=m),a[x]=m),b.mode==="write_attachment"||b.mode==="produce")c[x]===-1&&(c[x]=m),l[x]=m,y.type==="color"&&(d[x]=b.handle);else if(b.mode==="sample"&&b.handle._kind==="depth"&&y.kind==="transient"&&l[x]!==-1&&y.describe(t).antialias){let v=l[x],w=this._depthResolveByResId[x]._id;h[x]!==v&&(h[x]=v,this._activePasses[v].depthResolves.push(b.handle),n[w]===-1&&(n[w]=v)),a[w]=m}else b.mode==="sample"&&b.handle._kind==="color"&&y.kind==="transient"&&l[x]!==-1&&!this._activePasses[l[x]].resolvesColor&&y.describe(t).antialias&&(this._activePasses[l[x]].resolvesColor=!0)}}for(let m=0;m<o;m++){let g=n[m];g!==-1&&(this._acquireAt[g].push(m),this._releaseAt[a[m]].push(m));let f=l[m];f!==-1&&this._resources[m].type==="color"&&this._activePasses[f].finishedColors.push(d[m])}let u=this._camerasSeen;u.clear();for(let m=s-1;m>=0;m--){let g=this._activePasses[m],f=g.pass.camera;if(!f?.renderTexture||u.has(f))continue;let b=this._cameraTarget(f);l[b.color._id]===m&&(u.add(f),g.copyCameras.push(f),g.finishedColors.push(b.texture))}}prepareCameras(t){_i(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(no(r,t),_i(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,i=this._savedBind=e.renderTarget.getBindState(this._savedBind),s=i.target,o=!!i.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,o),c=a!==(e.type===qe.WEBGL);t.defaultFrontFaceInverted=a;for(let l=0;l<this._activePasses.length;l++)this._activePasses[l].pass.prepare?.(t);for(let l=0;l<this._activePasses.length;l++){let d=this._activePasses[l],{pass:h}=d,u=this._acquireAt[l];for(let _=0;_<u.length;_++){let S=this._resources[u[_]],M=S.describe(t),V=vr.getOptimalTexture(M);M.label&&(V.source.label=M.label),S.texture=V}let{target:m,flipY:g,frame:f}=this._resolveTarget(d,l,t,c,o);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=s,n.clear=at.NONE,n.frame=Dt(t.view3d.camera).frame,n.flipY=o,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let _=this._resolveClear(d,l);if(n.target=m,n.clear=_,n.frame=f??void 0,n.flipY=g,e.renderTarget.bind(n),(_&at.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,f){let S=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=Fi(f,S,Vl)}}let b=d.sampleAccesses,x=d.lastSampleSourceUids;for(let _=0;_<b.length;_++){let S=b[_],M=S.binding,V=S.handle;V._kind==="depth"&&this._depthResolvedAtByResId[V._id]!==-1&&(V=this._depthResolveByResId[V._id]);let O=this._bindResource(V,t);M.group.setResource(O,M.slot),M.styleSlot!==void 0&&M.group.setResource(O.style,M.styleSlot);let Q=O,N=Q?.source?.uid??Q?.uid??-1;if(N!==x[_]&&(x[_]=N,e.type===qe.WEBGPU&&h.bit!==void 0)){let B=t.view3d._meshBatches;for(let k=0;k<B.length;k++){let G=B[k].drawLists[h.bit];G&&G.gpuData.bundleDirtyId++}}}let y=m!==null&&h.camera&&h.camera!==t.view3d.camera?h.camera:null,v=y&&oo(y,t,t.activeViewport,this.resolution);if(y===null)h.render(t);else if(v){let _=t.activeViewport;r.setViewport(v),t.activeViewport=v,h.render(t),t.activeViewport=_,r.setViewport(_)}let w=d.depthResolves;for(let _=0;_<w.length;_++)this._resolveDepth(d,w[_],m,r,t);let C=w.length>0;!C&&d.resolvesColor&&(r.resolveColor(),C=!0);let D=d.copyCameras;for(let _=0;_<D.length;_++){let S=D[_],M=S.renderTexture,V=this._drawTarget(S,t),O=M.source.format;this._cameraTargetFormat(S)===O?r.copyColor(V,M,t):(!C&&V.target.colorTexture.source.antialias&&(r.resolveColor(),C=!0),r.outputColor(V,M,t,er(O)?null:t.view3d.toneMapping))}let L=d.finishedColors;for(let _=0;_<L.length;_++){let S=L[_],M=this.getTexture(S,t).source;!C&&M.antialias&&this._resources[S._id].kind==="transient"&&!this._cameraTargetColors.has(S._id)&&(r.resolveColor(),C=!0),M.autoGenerateMipmaps&&r.generateMips(S,t)}let F=this._releaseAt[l];for(let _=0;_<F.length;_++){let S=this._resources[F[_]];vr.returnTexture(S.texture),S.texture=null}}e.renderTarget.bind(i),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let i=this._resources[t._id];return i.cachedDepthViewSource!==r&&(i.cachedDepthView?.destroy(),i.cachedDepthView=new bs(r,{aspect:"depth-only"}),i.cachedDepthViewSource=r),i.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let i=r.getter(e);if(i instanceof Z)return i;let s=i.source;return(!r.cachedTexture||r.cachedTexture.source!==s)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new Z({source:s})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let i=this._passes[r];if(i.colorHandles.length<2)continue;let s=[];for(let o=0;o<i.colorHandles.length;o++){let n=this._resources[i.colorHandles[o]._id];s.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}Xn(i.pass.name,s,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],i={width:0,height:0,format:$r,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",s=>{let o=r.describe(s);return i.width=o.width,i.height=o.height,i.format=o.format,i.label??=`${o.label??"depthTransient"}Resolve`,i})}_resolveDepth(t,e,r,i,s){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:o,source:n}=this.getTexture(e,s),a=this.getTexture(this._depthResolveByResId[e._id],s);Xr.target=r,Fi(o,n.resolution,Xr.viewport),i.copyDepth(Xr,a,s),Xr.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,i,s){let o=Nl,n=t.attachments;if(n===null)return o.target=null,o.flipY=s,o.frame=null,o;let a=t.colorHandles,c=!1,l=null,d=s;if(n.colors)for(let h=0;h<a.length;h++){let u=a[h]._id,m=this._resources[u],g=this._attachmentSource(m,r);l===null&&m.kind==="transient"&&(l=m.texture.frame,d=this._cameraTargetColors.has(u)?s:i),n.colors[h].texture!==g&&(n.colors[h].texture=g,c=!0)}if(t.depthHandle!==null){let h=this._resources[t.depthHandle._id],u=this._attachmentSource(h,r);l===null&&h.kind==="transient"&&(l=h.texture.frame,d=i),n.depth.texture!==u&&(n.depth.texture=u,c=!0)}return o.flipY=d,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),o.target=t.cachedTarget,n.colors&&o.target!==r.defaultTarget&&this._setColorAttachments(o.target,t,e),o.frame=l,o}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:i,source:s}=this.getTexture(t,e),o=.5/s.pixelWidth,n=.5/s.pixelHeight;r[0]=o,r[1]=n,r[2]=i.width/s.pixelWidth-o,r[3]=i.height/s.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,i=this._defaultCacheKey;i.colors[0].texture===e&&i.depth.texture===r||(i.colors[0].texture=e,i.depth.texture=r,this._renderTargetCache.addToCache(i,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let i=t.colorAttachments,s=i.length>1;for(let o=0;o<i.length;o++){let n=i[o],a=e.colorHandles[o]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),s){let l=this._effectiveLoadOp(a,r);n.loadOp!==l&&(n.loadOp=l)}}}_resolveClear(t,e){let r=t.record.accesses,i=!1,s=!1;for(let o=0;o<r.length;o++){let n=r[o];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?i=!0:n.handle._kind==="depth"&&(s=!0))}return i&&s?at.ALL:i?at.COLOR:s?at.DEPTH:at.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,i=e.uid,s=r?r.uid:-1,o=this._lastColorUid!==-1&&i!==this._lastColorUid,n=this._lastDepthUid!==-1&&s!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(o||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=Z.EMPTY.source,this._defaultCacheKey.depth.texture=Z.EMPTY.source),this._lastColorUid=i,this._lastDepthUid=s,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let i=e[r];if(this._resources[i.handle._id].kind!=="transient")continue;let s=i.binding,o=i.handle._kind==="depth"?Ir:Z.EMPTY.source;s.group.setResource(o,s.slot),s.styleSlot!==void 0&&s.group.setResource(Z.EMPTY.source.style,s.styleSlot)}}}};var Jn={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},Ei={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},ea=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,ta={vertex:ea,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},ra={vertex:ea,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function ia(){let e=[],r=i=>{let s=[0,1,2,0,2,3];for(let o=0;o<s.length;o++){let n=i[s[o]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new Et({attributes:{aPosition:e}})}function sa(){let t=new Tr;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var oa=`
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
`,zl={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${oa}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:ta},Ul={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${oa}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:ra},na=class extends Re{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:H.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=ia(),this._state=sa(),this._cubeBindGroup=new Ft({uCube:Jt.source,uCubeSampler:Jt.source.style}),this._gradientUniforms=new nt({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new Ft({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let i,s,o,n=null;r instanceof Ke?(i=Jn,n=Ws(!er(r.source.format)),s=zl,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),o=this._cubeBindGroup):(i=Ei,s=Ul,typeof r=="number"?(ut(this._skyColor,0,Ne.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):ao(r,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==i||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[i];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,s),this._cachedToneBit=a,this._cachedBackgroundBit=i,this._cachedDecodeBit=n,i===Ei&&(this._cubeBindGroup.setResource(Jt.source,"uCube"),this._cubeBindGroup.setResource(Jt.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Dt(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var gt=class extends Re{_forward;cullResults=new co;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&H.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let i=e[r].drawLists[this.bit];if(i&&i.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var aa=class extends gt{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:H.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var ca=class extends Re{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:H.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var la=class extends Re{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:H.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===qe.WEBGL&&!r.backBuffer.useBackBuffer&&We(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var ha=class extends Re{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:H.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var da=class extends gt{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:H.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var ua=class extends gt{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:H.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var ma=class extends gt{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:H.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var fa={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var Li={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var pa={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var ga={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var _a={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var xa={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var ya=24;function Gl(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let i=t.splits;e[r+20]=i?.[0]??1e30,e[r+21]=i?.[1]??1e30,e[r+22]=i?.[2]??1e30,e[r+23]=i?.[3]??1e30}var va=class{data=new Float32Array(io*ya);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Gl(t,this.data,this._count*ya),this._count++}};var Hl=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function ba(t,e){return e==="rgba8unorm"&&t.type===qe.WEBGL?!1:Hl.has(e)}var It=class wa{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new X,this.direction=r!==void 0?r:new X(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new wa().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new X,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new X;let i=e.x-this.origin.x,s=e.y-this.origin.y,o=e.z-this.origin.z,n=i*this.direction.x+s*this.direction.y+o*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,i=e.y-this.origin.y,s=e.z-this.origin.z,o=r*this.direction.x+i*this.direction.y+s*this.direction.z;if(o<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*o,a=this.origin.y+this.direction.y*o,c=this.origin.z+this.direction.z*o,l=n-e.x,d=a-e.y,h=c-e.z;return l*l+d*d+h*h}intersectSphere(e,r){let i=this.intersectSphereT(e);return i===-1?null:this.at(i,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,i=e.center.y-this.origin.y,s=e.center.z-this.origin.z,o=r*this.direction.x+i*this.direction.y+s*this.direction.z,n=r*r+i*i+s*s-o*o,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),l=o-c,d=o+c;return d<0?-1:l<0?d:l}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?(r||=new X,r.copyFrom(this.origin)):null;let s=-e.distanceToPoint(this.origin)/i;return s<0?null:this.at(s,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let i=this.intersectBoxT(e);return i===-1?null:this.at(i,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,i=1/this.direction.y,s=1/this.direction.z,o=this.origin,n,a,c,l,d,h;return r>=0?(n=(e.min.x-o.x)*r,a=(e.max.x-o.x)*r):(n=(e.max.x-o.x)*r,a=(e.min.x-o.x)*r),i>=0?(c=(e.min.y-o.y)*i,l=(e.max.y-o.y)*i):(c=(e.max.y-o.y)*i,l=(e.min.y-o.y)*i),n>l||c>a||((c>n||Number.isNaN(n))&&(n=c),(l<a||Number.isNaN(a))&&(a=l),s>=0?(d=(e.min.z-o.z)*s,h=(e.max.z-o.z)*s):(d=(e.max.z-o.z)*s,h=(e.min.z-o.z)*s),n>h||d>a)||((d>n||Number.isNaN(n))&&(n=d),(h<a||Number.isNaN(a))&&(a=h),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var Nt=class Ta{x=0;y=0;static get shared(){return Oi.x=0,Oi.y=0,Oi}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new Ta(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,i=this){return i.x=this.x+e.x*r,i.y=this.y+e.y*r,i}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,i=this){return i.x=di(this.x,e.x,r.x),i.y=di(this.y,e.y,r.y),i}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let i=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*i,r.y=this.y*i,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,i=this.y-e.y;return Math.sqrt(r*r+i*i)}distanceToSquared(e){let r=this.x-e.x,i=this.y-e.y;return r*r+i*i}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let i=this.x,s=this.y,o=e.elements;return r.x=o[0]*i+o[3]*s+o[6],r.y=o[1]*i+o[4]*s+o[7],r}rotate(e,r=this){let i=Math.cos(e),s=Math.sin(e),o=this.x,n=this.y;return r.x=o*i-n*s,r.y=o*s+n*i,r}rotateAround(e,r,i=this){let s=Math.cos(r),o=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return i.x=n*s-a*o+e.x,i.y=n*o+a*s+e.y,i}},Oi=new Nt;function Ca(){return{point:new X,normal:new X,uv:new Nt,distance:-1,triangleIndex:-1}}function zt(){return{target:null,point:new X,localPoint:new X,normal:new X,uv:new Nt,distance:-1,triangleIndex:-1}}function Da(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Sa(t,e,r,i=1/0){if(e.topology!=="triangle-list")return-1;let s=e.bounds3D,o=t.intersectBoxT(s);if(o===-1||o>=i&&!s.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,l=c?c.data:null,d=l?l.length/3:a.length/9,h=t.origin.x,u=t.origin.y,m=t.origin.z,g=t.direction.x,f=t.direction.y,b=t.direction.z,x=i,y=-1,v=0,w=0,C=0,D=0,L=0;for(let S=0;S<d;S++){let M=l?l[S*3]:S*3,V=l?l[S*3+1]:S*3+1,O=l?l[S*3+2]:S*3+2,Q=a[M*3],N=a[M*3+1],B=a[M*3+2],k=a[V*3],G=a[V*3+1],j=a[V*3+2],ce=a[O*3],ye=a[O*3+1],Wt=a[O*3+2],Fe=k-Q,Se=G-N,me=j-B,ve=ce-Q,Ie=ye-N,Pe=Wt-B,Ee=f*Pe-b*Ie,le=b*ve-g*Pe,st=g*Ie-f*ve,q=Fe*Ee+Se*le+me*st;if(q>-1e-7&&q<1e-7)continue;let se=1/q,Te=h-Q,He=u-N,R=m-B,be=se*(Te*Ee+He*le+R*st);if(be<0||be>1)continue;let bt=He*me-R*Se,lr=R*Fe-Te*me,hr=Te*Se-He*Fe,oe=se*(g*bt+f*lr+b*hr);if(oe<0||be+oe>1)continue;let jt=se*(ve*bt+Ie*lr+Pe*hr);jt<1e-7||jt>=x||(x=jt,y=S,v=be,w=oe,C=Se*Pe-me*Ie,D=me*ve-Fe*Pe,L=Fe*Ie-Se*ve)}if(y<0)return-1;let F=Math.sqrt(C*C+D*D+L*L);F>0?r.normal.set(C/F,D/F,L/F):r.normal.set(0,0,0),r.point.set(h+g*x,u+f*x,m+b*x),r.distance=x,r.triangleIndex=y;let _=e.attributes.aUV?.buffer.data;if(_ instanceof Float32Array&&l){let S=l[y*3],M=l[y*3+1],V=l[y*3+2],O=1-v-w;r.uv.x=_[S*2]*O+_[M*2]*v+_[V*2]*w,r.uv.y=_[S*2+1]*O+_[M*2+1]*v+_[V*2+1]*w}else if(_ instanceof Float32Array){let S=y*3,M=y*3+1,V=y*3+2,O=1-v-w;r.uv.x=_[S*2]*O+_[M*2]*v+_[V*2]*w,r.uv.y=_[S*2+1]*O+_[M*2+1]*v+_[V*2+1]*w}else r.uv.x=v,r.uv.y=w;return x}function Ia(t){if(t instanceof de){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof we||t instanceof te){let{min:e,max:r}=t instanceof te?t.bounds3D:t,i=Math.max(e.x*e.x,r.x*r.x),s=Math.max(e.y*e.y,r.y*r.y),o=Math.max(e.z*e.z,r.z*r.z);return i+s+o}return t.boundingRadiusSq}function Pa(t,e,r,i=1/0){if(e instanceof we){let s=t.intersectBoxT(e);return s===-1?-1:(t.at(s,r.point),r.distance=s,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,s)}if(e instanceof de){let s=t.intersectSphereT(e);return s===-1?-1:(t.at(s,r.point),r.distance=s,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,s)}return e instanceof te?Sa(t,e,r,i):e.raycast(t,r)}var Pt={};function Qe(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:Pt,hit:zt(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,Ba)),r}var Ba={hit3D:{configurable:!0,get(){let t=Qe(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=Qe(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=Qe(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(_s.prototype,Ba);var Ra=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],ka=200,ql=6e4,Aa=Object.create(null);for(let t of[...Ra,"mouseover","mouseout","wheel"])t.endsWith("outside")||(Aa[t]={onKey:"on"+t,captureKey:t+"capture"});function Ae(t,e,r){let i=t,s=t._events[e];if(s)if("fn"in s)s.once&&i.removeListener(e,s.fn,void 0,!0),s.fn.call(s.context,r);else for(let o=0,n=s.length;o<n&&!r.propagationImmediatelyStopped;o++)s[o].once&&i.removeListener(e,s[o].fn,void 0,!0),s[o].fn.call(s[o].context,r)}var Kl=0,Wl=1,Ma=2,Vi=3;function Ue(t,e){return t[e]}var zi=!1;xr.register({clear:()=>{zi=!1}});function Ni(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var Fa=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=Pt;_movePick3D=null;_cursorFallback;_lastHit=zt();_raycastHit=zt();_scratchWorldRay=new It;_scratchGlobal=new Nt;_scratchLocalRay=new It;_scratchNormalMatrix=new ee;_scratchWorldPoint=new X;_scratchCenter=new X;_scratchHit=Ca();_scratchClipRay=new It;_scratchClipPoint=new X;constructor(t){this._view=t,t.eventMode="static";for(let e of Ra)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=Pt,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!zi&&br.defaultEventMode!==void 0&&(zi=!0,br.defaultEventMode!=="passive"&&J(`The renderer eventMode default ('${br.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,i=r.width,s=r.height,o=(t+r.anchor.x*i)/i,n=(e+r.anchor.y*s)/s;return o>=0&&o<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,i=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(i.x,i.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let s=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,s)?(e||(this._raycastHit=zt()),s):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let i=this._interactiveList,s=i.pop();s!==t&&(i[r]=s,s._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,i=t.origin.x,s=t.origin.y,o=t.origin.z,n=this._clipVolumeCount>0?++Kl:0,a=1/0,c=null,l=null,d=!1;for(let h=0;h<r.length;h++){let u=r[h],m=u._hitVolumeResolved??u._getDefaultHitVolume();if(!m||u._worldVisible===0)continue;let g=u.worldTransform.elements;this._scratchCenter.set(g[12],g[13],g[14]);let f=Ia(m)*u._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>f||n!==0&&!this._passesClipPrefilter(u,t,n))continue;let b=this._toLocalRay(t,u._getInverseWorldTransform());if(Pa(this._scratchLocalRay,m,this._scratchHit,a*b)<0)continue;this._scratchHit.point.applyAffineMatrix4(u.worldTransform,this._scratchWorldPoint);let x=this._scratchWorldPoint.x-i,y=this._scratchWorldPoint.y-s,v=this._scratchWorldPoint.z-o,w=Math.sqrt(x*x+y*y+v*v);if(w>=a)continue;let C=this._resolvePickTarget(u,this._scratchWorldPoint);C&&(a=w,c=C,l=u,d=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(d?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let i=t.direction,s=e.elements,o=s[0]*i.x+s[4]*i.y+s[8]*i.z,n=s[1]*i.x+s[5]*i.y+s[9]*i.z,a=s[2]*i.x+s[6]*i.y+s[10]*i.z,c=Math.sqrt(o*o+n*n+a*a)||1,l=1/c;return r.direction.x=o*l,r.direction.y=n*l,r.direction.z=a*l,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,i=t.isInteractive()?t:null,s=t.parent;for(;s;){if(!s._interactiveChildren||s._eventMode==="none"||r&&s._hitVolumeInput!==null&&!this._clipContains(s,e))return null;i===null&&s.isInteractive()&&(i=s),s=s.parent}return i}_passesClipPrefilter(t,e,r){let i=t.parent;for(;i;){let s=i._hitVolumeInput!==null?i._hitVolumeResolved:null;if(s!==null){if(i._clipRayStamp!==r){i._clipRayStamp=r;let o=e.applyMatrix4(i._getInverseWorldTransform(),this._scratchClipRay);s instanceof we?i._clipRayHit=o.intersectBoxT(s)!==-1:s instanceof de?i._clipRayHit=o.intersectSphereT(s)!==-1:s instanceof te?i._clipRayHit=o.intersectBoxT(s.bounds3D)!==-1:i._clipRayHit=!0}if(!i._clipRayHit)return!1}i=i.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let i=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof we||r instanceof de?r.containsPoint(i):r instanceof te?r.bounds3D.containsPoint(i):r.containsPoint===void 0||r.containsPoint(i)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),i=!1;if(r){r.lastEventTime=e.timeStamp;let s=r.overPath?Ni(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,s,null),s){let o=e.pointerType==="mouse"||e.pointerType==="pen";i=this._emit3DChain(e,"pointerout",s),o&&this._emit3DChain(e,"mouseout",s),this._emitEnterLeaveWalk(e,s,null,!1,o)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,i&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let i=this._getPointerRecord(e.pointerId,e.timeStamp),s=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let o=this._emit3DChain(e,"pointerover",r);s&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,s),i.overPath&&this._releasePath(i.overPath),i.overPath=this._capturePath(r),o&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,i=this._getPointerRecord(e.pointerId,e.timeStamp),s=e.button??0,o=i.pressPathByButton[s];o?this._releasePath(o):i.heldPressCount++,i.pressPathByButton[s]=r?this._capturePath(r):this._acquirePath(),i.clickToken=Pt,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let i=this._pointerRecords.get(e.pointerId);if(!i&&r&&(i=this._getPointerRecord(e.pointerId,e.timeStamp)),i){i.lastEventTime=e.timeStamp;let s=i.overPath?Ni(i.overPath):null;if(s!==r){let o=e.pointerType==="mouse"||e.pointerType==="pen";s&&(this._writeFields(e,s,r),this._emit3DChain(e,"pointerout",s),o&&this._emit3DChain(e,"mouseout",s),this._isInChain(s,r)||this._emitEnterLeaveWalk(e,s,r,!1,o)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),o&&this._emit3DChain(e,"mouseover",r),(!s||!this._isInChain(r,s))&&this._emitEnterLeaveWalk(e,r,s,!0,o)),i.overPath&&this._releasePath(i.overPath),i.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,i=r?this._capturePath(r):null,s=!1;this._writeFields(e,r,r),r&&(s=this._emit3DChain(e,t,r,i)),this._reconcileRelease(e,i,!0),i&&this._releasePath(i),s&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let i=r.clickTarget3D;if(this._writeFields(e,i,this._currentPick3D),!i)return;let s=e.detail;e.detail=r.clickDetail;let o;try{o=this._emit3DChain(e,t,i)}finally{e.detail=s}o&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let i=this._pointerRecords.get(t.pointerId);i&&(i.lastEventTime=t.timeStamp);let s=t.button??0,o=i?i.pressPathByButton[s]:null;if(!i||!o)return;let n=Ni(o);i.pressPathByButton[s]=null,i.heldPressCount--,this._releasePath(o);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(i.clickTarget3D=a,i.clickDetail=a?this._countClick(t.pointerId,s,a):0,i.clickToken=t.nativeEvent):i.heldPressCount===0&&this._freePointerRecord(t.pointerId,i)}_emitUpOutsideWalk(t,e,r){let i=t.pointerType,s=null,o="";i==="touch"?(s="touchendoutside",o="ontouchendoutside"):(i==="mouse"||i==="pen")&&(s=t.button===2?"rightupoutside":"mouseupoutside",o=t.button===2?"onrightupoutside":"onmouseupoutside");let n=Qe(t),a=t,c=a.type,l=t.target,d=t.currentTarget,h=n.target,u=n.currentTarget,m=t.path,g=t.eventPhase,f=t.propagationStopped,b=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Vi,t.target=e,n.target=e;let x=e;try{for(;x&&(r===null||!r.includes(x));)x.isInteractive()&&(t.currentTarget=x,n.currentTarget=x,a.type="pointerupoutside",Ue(x,"onpointerupoutside")?.call(x,t),Ae(x,"pointerupoutside",t),s&&(a.type=s,Ue(x,o)?.call(x,t),Ae(x,s,t))),x=x.parent}finally{a.type=c,t.target=l,t.currentTarget=d,n.target=h,n.currentTarget=u,t.path=m,t.eventPhase=g,t.propagationStopped=f,t.propagationImmediatelyStopped=b}return x}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let i=performance.now(),s=this._clickHistories.get(t);s||(this._sweepClickHistories(i),s=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,s)),s.lastClickTime=i;let o=s.byButton[e];return o||(o=s.byButton[e]={clickCount:0,target:null,timeStamp:0}),o.target===r&&i-o.timeStamp<ka?o.clickCount++:o.clickCount=1,o.target=r,o.timeStamp=i,o.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=ka){let i=r.byButton;for(let s=0;s<i.length;s++){let o=i[s];o&&(o.clickCount=0,o.target=null,o.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:Pt},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=ql&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let i=0;i<r.length;i++){let s=r[i];s&&(this._releasePath(s),r[i]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=Pt,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let i=Qe(t);r!==null&&Da(this._lastHit,i.hit),i.hasHit=r!==null,i.target=e,i.token=t.nativeEvent}_emit3DChain(t,e,r,i){let s=Qe(t),o=t,n=o.type,a=t.target,c=t.currentTarget,l=s.currentTarget,d=t.path,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,o.type=e,t.target=r;let{onKey:g,captureKey:f}=Aa[e],b=i==null,x=i??this._capturePath(r);t.path=x;let y=!1;try{t.eventPhase=Wl;for(let v=0,w=x.length-1;v<w;v++){let C=x[v];if(C.isInteractive()&&(t.currentTarget=C,s.currentTarget=C,Ue(C,g)?.call(C,t),Ae(C,f,t),t.propagationStopped||t.propagationImmediatelyStopped)){y=!0;break}}if(!y&&r.isInteractive()&&(t.eventPhase=Ma,t.currentTarget=r,s.currentTarget=r,Ue(r,g)?.call(r,t),Ae(r,f,t),Ae(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(y=!0)),!y){t.eventPhase=Vi;for(let v=x.length-2;v>=0;v--){let w=x[v];if(w.isInteractive()&&(t.currentTarget=w,s.currentTarget=w,Ue(w,g)?.call(w,t),Ae(w,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){y=!0;break}}}}finally{b&&this._releasePath(x),o.type=n,t.target=a,t.currentTarget=c,s.currentTarget=l,t.path=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}return y}_emitEnterLeaveWalk(t,e,r,i,s){let o=i?"pointerenter":"pointerleave",n=i?"pointerentercapture":"pointerleavecapture",a=i?"onpointerenter":"onpointerleave",c=i?"mouseenter":"mouseleave",l=i?"mouseentercapture":"mouseleavecapture",d=i?"onmouseenter":"onmouseleave",h=Qe(t),u=t,m=u.type,g=t.target,f=t.currentTarget,b=t.path,x=t.eventPhase,y=t.propagationStopped,v=t.propagationImmediatelyStopped,w=h.target,C=h.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Ma;let D=e;try{for(;D&&(i?D!==r:!this._isInChain(D,r));)D.isInteractive()&&(h.target=D,h.currentTarget=D,t.target=D,t.currentTarget=D,u.type=o,Ue(D,a)?.call(D,t),Ae(D,n,t),Ae(D,o,t),s&&(u.type=c,Ue(D,d)?.call(D,t),Ae(D,l,t),Ae(D,c,t))),D=D.parent}finally{h.target=w,h.currentTarget=C,u.type=m,t.target=g,t.currentTarget=f,t.path=b,t.eventPhase=x,t.propagationStopped=y,t.propagationImmediatelyStopped=v}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let i=Qe(t),s=t.pointerType,o=null,n="";s==="touch"?(o="globaltouchmove",n="onglobaltouchmove"):(s==="mouse"||s==="pen")&&(o="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,l=t.currentTarget,d=i.currentTarget,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Vi;try{for(let g=0;g<e.length;g++){let f=e[g],b=f._events;b.globalpointermove===void 0&&!f.onglobalpointermove&&(o===null||b[o]===void 0&&!Ue(f,n))||f.isInteractive()&&f._worldVisible!==0&&this._resolvePickTarget(f)&&(t.currentTarget=f,i.currentTarget=f,a.type="globalpointermove",Ue(f,"onglobalpointermove")?.call(f,t),Ae(f,"globalpointermove",t),o&&(a.type=o,Ue(f,n)?.call(f,t),Ae(f,o,t)))}}finally{a.type=c,t.currentTarget=l,i.currentTarget=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}}};function Ut(t){let e=!1,r=t.parent;for(;r;){let i=r._eventMode;if(i==="none"||!r._interactiveChildren)return 0;(i==="static"||i==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function Ui(t,e,r){let i=t.children;for(let s=0;s<i.length;s++){let o=i[s],n=o._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&o._hasPickVolume())&&e._addInteractive(o),o._interactiveChildren&&Ui(o,e,r||a)}}function Gi(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i];s._pickIndex!==-1&&e._removeInteractive(s),s._eventMode!=="none"&&s._interactiveChildren&&Gi(s,e)}}function Ea(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i],o=s._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&s._hasPickVolume()&&e._addInteractive(s),s._interactiveChildren&&Ea(s,e)))}}function La(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i],o=s._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&s._pickIndex!==-1&&e._removeInteractive(s),s._interactiveChildren&&La(s,e)))}}var Oa={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,i=e==="dynamic",s=-1,o=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(s=Ut(this),s!==0&&(o=this._isPickCandidate()||s===2));let n=this._pickIndex!==-1;o!==n?o?r._addInteractive(this):r._removeInteractive(this,i):n&&i!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",l=e==="none"||!this._interactiveChildren,d=t==="none"||!this._interactiveChildren;a===c&&l===d||l&&d||this.children.length===0||(s===-1&&(s=Ut(this)),s!==0&&(d?Gi(this,r):l?Ui(this,r,c||s===2):s!==2&&(c?Ea(this,r):La(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=Ut(this);if(r===0)return;let i=this._view3d.events;t?Ui(this,i,this.isInteractive()||r===2):Gi(this,i)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=Mr(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&Ut(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new ee,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var Va={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function Hi(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var sr=class Yr extends te{static defaultOptions={...te.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return Yr._spriteQuad??=(()=>{let e=new Yr({flipV:!0});return e.destroy=yr,e})()}constructor(e={}){let r={...Yr.defaultOptions,...e},{width:i,height:s,flipV:o}=r,n=Hi(r.widthSegments,1),a=Hi(r.heightSegments,1),c=(n+1)*(a+1),l=n*a*2,d=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),m=c>65536?new Uint32Array(l*3):new Uint16Array(l*3),g=i*.5,f=s*.5,b=1/n,x=1/a,y=0,v=0,w=0;for(let L=0;L<=a;++L){let F=L*x;for(let _=0;_<=n;++_){let S=_*b;d[y++]=S*i-g,d[y++]=F*s-f,d[y++]=0,h[v++]=0,h[v++]=0,h[v++]=1,u[w++]=S,u[w++]=o?1-F:F}}let C=n+1,D=0;for(let L=0;L<a;++L){let F=(L+0)*C,_=(L+1)*C;for(let S=0;S<n;++S){let M=F+S,V=_+S;m[D++]=M,m[D++]=M+1,m[D++]=V,m[D++]=V,m[D++]=M+1,m[D++]=V+1}}super({...r,positions:d,normals:h,uvs:u,indices:m})}};var Na={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},za={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},Ua={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},Ga={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},Ha={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},qa={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var ja={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},Ka=new WeakMap,jl=0;function $l(t,e){let r=Ka.get(t);if(r)return r;let i=Object.create(null);if(e)for(let s in e.uniformStructures)i[s]=e.uniformStructures[s].type;return r={name:`effectFragment:${jl++}`,bindings:{fx:i},gpu:{header:t.gpu},gl:{header:t.gl}},Ka.set(t,r),r}function Xl(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=Z.WHITE.source,r.uTextureSampler=new ui({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=Z.WHITE.source,r.uTexture2Sampler=new ui({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=Ir);let i=new Ft(r);return{group:i,color:e.color?{group:i,slot:"uTexture"}:null,color2:e.color2?{group:i,slot:"uTexture2"}:null,depth:e.depth?{group:i,slot:"uFxDepthTexture"}:null}}var Wa=[0,0,1,1],Ze=class extends Re{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:H.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new Tr;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=Xl(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new nt({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(Wa),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(Wa),type:"vec4<f32>"}}),this._fxhBindGroup=new Ft({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Dt(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(Ks(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=Dt(e).projection.elements,i=this._fxhUniforms.uniforms.uFxClip;i[0]=e.near,i[1]=e.far,i[2]=r[0],i[3]=this._isWebGL?r[5]:-r[5];let s=this._fxhUniforms.uniforms.uFxTexel;s[0]=1/t.activeViewport.width,s[1]=1/t.activeViewport.height;let o=t.renderer.renderTarget.isFrontFaceInverted();s[2]=(this._isWebGL?0:1)^(o!==t.defaultFrontFaceInverted?1:0),s[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[Na];this._reads.color&&t.push(za),this._reads.color2&&t.push(Ua),this._reads.depth&&t.push(this._isWebGL?Ha:Ga),t.push($l(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,qa)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var $a=class extends Ze{constructor(t){super({renderer:t.renderer,label:"output",fragment:ja,reads:{color:t.source},writes:t.writes??null,extraBits:lo(t.toneMapping)})}};var Xa=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var Ya=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,or=class extends Xa{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,i){t.uniforms[e][r]=i,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let i=Ya.test(r.gpu)||Ya.test(r.gl);t.addPass(new Ze({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:i?t.sceneDepth:void 0},writes:e.output}))}};var nr=class extends Y{batch;constructor(t){let{size:e,parent:r,cull:i,instanceData:s,...o}=re(t);super({label:"BatchedMesh3D",...o}),this.batch=new jr({size:e,renderData:this,instanceData:s}),this.batch.cull=i??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,i,s,o){this.batch.setInstanceDataAt(t,e,r,i,s,o)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let i=e[r].geometry;i&&(t.has(i)||(t.add(i),i.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=ht(t,"geometry"),r=ht(t,"material");if(e||r){let i=new Set,s=new Set;for(let o of this.batch.items)e&&o.geometry&&!i.has(o.geometry)&&(i.add(o.geometry),o.geometry.destroy(!0)),r&&o.material&&!s.has(o.material)&&(s.add(o.material),o.material.destroy(t))}this.batch.destroy()}};var Qr=class _t extends Y{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new ee;view=new ee;viewProjection=new ee;frustum=new to;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new At(0,0,1,1);jitter=new gr;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:i,zoom:s,near:o,far:n,orthographicSize:a,clippingPlane:c,renderTexture:l,...d}={..._t.defaultOptions,...re(e)};super({label:"Camera3D",...d}),this.mode=r,this.fov=i,this.zoom=s,this.near=o,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=l??null}usePerspective(e=_t.defaultOptions.fov,r=_t.defaultOptions.near,i=_t.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=i}useOrthographic(e=_t.defaultOptions.orthographicSize,r=_t.defaultOptions.near,i=_t.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=i}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let i=this.orthographicSize/this.zoom;r.makeOrthographic(-i,i,i/e,-i/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*pr/2)/this.zoom}};var Je=class extends Y{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:i,shadow:s,...o}=t;super(o),this._color=new Ne(e),this.intensity=r??1,this.castShadow=i??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},s&&(s.bounds!==void 0&&(this.shadow.bounds=s.bounds),s.cascades!==void 0&&(this.shadow.cascades=s.cascades),s.update!==void 0&&(this.shadow.update=s.update),s.maxDistance!==void 0&&(this.shadow.maxDistance=s.maxDistance),s.lambda!==void 0&&(this.shadow.lambda=s.lambda),s.bias!==void 0&&(this.shadow.bias=s.bias),s.normalBias!==void 0&&(this.shadow.normalBias=s.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(ro(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var xt=class Qa extends Je{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...Qa.defaultOptions,...re(e)})}};var Za=class Ja extends Je{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:i,...s}={...Ja.defaultOptions,...re(e)};super({label:"PointLight",...s}),this.range=r,this.radius=i,this.castShadow&&J("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var ec=class tc extends Je{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:i,coneAngle:s,penumbra:o,...n}={...tc.defaultOptions,...re(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=i,this.coneAngle=s,this.penumbra=o}};var qi=new ee,rc=0,ic=class sc{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++rc;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...sc.defaultOptions,...re(e)};let{parent:r,joints:i,inverseBindMatrices:s,labels:o,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=i.length,this.parent=r,this.joints=i,this.inverseBindMatrices=s,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(o){this._labelToIndex=Object.create(null);for(let a=0;a<o.length;a++)this._labelToIndex[o[a]]=a}n&&(qi.fromArray(n).getInverse(qi,!0),this._bindShapeInverse=new Float32Array(qi.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,i,s,o,n,a,c,l=1,d=1,h=1){let u=e*3;this.localPosition[u+0]=r,this.localPosition[u+1]=i,this.localPosition[u+2]=s;let m=e*4;this.localRotation[m+0]=o,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let g=e*3;this.localScale[g+0]=l,this.localScale[g+1]=d,this.localScale[g+2]=h,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?ee.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&ee.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];ee.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++rc,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:i,src:s}=e[r];s._localTransformDirty&&(s.updateLocalTransform(),s._localTransformDirty=!1);let o=s.localTransform.elements,n=s.quaternion,a=s.scale,c=i*3,l=i*4,d=this.localPosition,h=this.localRotation,u=this.localScale;(d[c]!==o[12]||d[c+1]!==o[13]||d[c+2]!==o[14]||h[l]!==Math.fround(n.x)||h[l+1]!==Math.fround(n.y)||h[l+2]!==Math.fround(n.z)||h[l+3]!==Math.fround(n.w)||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z))&&(d[c]=o[12],d[c+1]=o[13],d[c+2]=o[14],h[l]=n.x,h[l+1]=n.y,h[l+2]=n.z,h[l+3]=n.w,u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let i=e*3,s=e*4,o=e*3,n=e*16,a=this.localPosition[i+0],c=this.localPosition[i+1],l=this.localPosition[i+2],d=this.localRotation[s+0],h=this.localRotation[s+1],u=this.localRotation[s+2],m=this.localRotation[s+3],g=this.localScale[o+0],f=this.localScale[o+1],b=this.localScale[o+2],x=d+d,y=h+h,v=u+u,w=d*x,C=d*y,D=d*v,L=h*y,F=h*v,_=u*v,S=m*x,M=m*y,V=m*v;r[n+0]=(1-(L+_))*g,r[n+1]=(C+V)*g,r[n+2]=(D-M)*g,r[n+3]=0,r[n+4]=(C-V)*f,r[n+5]=(1-(w+_))*f,r[n+6]=(F+S)*f,r[n+7]=0,r[n+8]=(D+M)*b,r[n+9]=(F-S)*b,r[n+10]=(1-(w+L))*b,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=l,r[n+15]=1}};var Yl=new ee,oc=new X,nc=new lt,ac=new X;function lc(t,e){if(t instanceof ae)e.add(t.material);else if(t instanceof nr){let i=t.batch.items;for(let s=0;s<i.length;s++)i[s].material&&e.add(i[s].material)}let r=t.children;for(let i=0;i<r.length;i++){let s=r[i];s instanceof Wi||lc(s,e)}}function cc(t,e){if(typeof e=="function"){let i=new Map;return t.map(s=>{let o=i.get(s);return o||i.set(s,o=e(s)),o})}if(Array.isArray(e))return t.map((i,s)=>e[s]??i);let r=e;return t.map(i=>i.label!==void 0&&r[i.label]||i)}var Wi=class Ki extends Y{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof Vr&&(e={source:e});let{source:r,scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,hitVolume:c,width:l,height:d,depth:h,parent:u,materials:m,...g}={...Ki.defaultOptions,...re(e)};super({label:"Model3D",...g}),this.source=r,m&&(this._materials=cc(r.materials,m));let f=r._descriptor,b=this.skeletons,x={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:s,receiveShadow:o},{nodeMap:y,detachedSkinnedNodes:v}=x;if(f.skins&&f.skins.forEach(w=>{let C=new ic({parent:w.skeletonParent,joints:w.skeletonJoints,inverseBindMatrices:w.inverseBindMatrices,labels:w.skeletonLabels,bindShapeMatrix:w.bindShapeMatrix});if(b.push(C),!!w.skeletonNodes)for(let D=0;D<w.skeletonNodes.length;D++){let L=w.skeletonNodes[D],F=f.nodes?.[L];if(F){let _=F.position,S=F.rotation,M=F.scale;C.setLocalTRS(D,_?.[0]??0,_?.[1]??0,_?.[2]??0,S?.[0]??0,S?.[1]??0,S?.[2]??0,S?.[3]??1,M?.[0]??1,M?.[1]??1,M?.[2]??1)}y[L]={skeleton:C,boneIndex:D}}}),f.scenes&&f.scenes.length>0){let w=f.scenes[f.defaultScene??0];i&&(w=r.scene[i]||w),w.children&&w.children.forEach(C=>{let D=this._createNode(C,x);D.length&&this.addChild(...D)})}else if(f.nodes&&f.nodes.length>0){let w=this._createNode(0,x);w.length&&this.addChild(...w)}for(let[w,C]of v){let D=y[C];(D instanceof Y?D:this).addChild(y[w])}if(f.skins)for(let w=0;w<f.skins.length;w++){let C=b[w],D=f.skins[w].skeletonNodes;if(D)for(let L=0;L<D.length;L++){let F=D[L];if(v.has(F))continue;let _=y[F];_ instanceof Y&&C.bindContainerBone(L,_)}}Object.keys(r.animations).length&&(this.player=new Io({target:this,animations:r.animations,nodeMap:y,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),l!==void 0&&(this.width=l),d!==void 0&&(this.height=d),h!==void 0&&(this.depth=h),u?.addChild(this)}_createMesh(e,r){let i=this.source.geometries[e.geometry];if(!i)return new Y;let s=e.materials||[],o=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=i[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(d,h)=>{let u=s[h],m=new ae({geometry:d,material:this.materials[u],skeleton:o,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:u}),m};if(i.length===1)return c(i[0],0);let l=new Y;return i.forEach((d,h)=>l.addChild(c(d,h))),a&&(l.weights=a),l}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new Y;let{type:i,color:s,intensity:o,range:n,coneAngle:a,penumbra:c}=r;return i===0?new xt({color:s,intensity:o}):i===1?new Za({color:s,intensity:o,range:n}):i===2?new ec({color:s,intensity:o,range:n,coneAngle:a,penumbra:c}):new Y}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new Y;let{mode:i,fov:s,near:o,far:n,orthographicSize:a}=r,c=new Qr({mode:i===1?"orthographic":"perspective",fov:s,near:o,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let i=this.source._descriptor,s=i.nodes?.[e];if(!s)return[];let o=s.children?.flatMap(l=>this._createNode(l,r))??[];if(s.isJoint)return o;let n;s.geometry!==void 0?n=this._createMesh(s,r):s.light!==void 0?n=this._createLight(s):s.camera!==void 0?n=this._createCamera(s):n=new Y;let a=s.skin!==void 0?i.skins?.[s.skin]:void 0,c=a!==void 0&&s.geometry!==void 0;return c?a.bindShapeMatrix&&(Yl.fromArray(a.bindShapeMatrix).decompose(oc,nc,ac),n.position.copyFrom(oc),n.quaternion.copyFrom(nc),n.scale.copyFrom(ac)):(s.position&&n.position.fromArray(s.position),s.scale&&n.scale.fromArray(s.scale),s.rotation&&n.quaternion.fromArray(s.rotation)),s.label&&(n.label=s.label),s.visible===!1&&(n.visible=!1),o.length&&n.addChild(...o),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&cc(this.source.materials,e);let r=this.materials;for(let{mesh:i,index:s}of this._builtMeshes){let o=i.parent;for(;o&&o!==this;)o=o.parent;o&&(i.material=r[s])}}static from(e,r){return new Ki({...r,source:e})}unload(){super.unload();let e=new Set;lc(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function hc(t,e){let r=e.passes?.filter(_=>_.enabled)??[],i=r.filter(_=>_.stage==="beforeOpaque"),s=r.filter(_=>_.stage==="afterOpaque"),o=r.filter(_=>_.stage==="afterTransparent"),n=r.filter(_=>_.stage==="beforeToneMapping"),a=r.filter(_=>_.stage==="afterToneMapping");Ql(t,n,a);let c=n.length>0,l=e.toneMapping,d=c&&l!=="custom"?l:void 0,h=Ms(e.passes??[],e.sceneOutputs),u=n.length+a.length,m=(e.composite??!1)||u>0||h.length>0,g=d||m&&u===0?["outputPass"]:[],f=[...n,...g,...a],b=f[0],x=b instanceof or&&b.inputMips,y=t.view.antialias&&h.every(_=>ba(t,_.format)),v=new Zn({globalTextureBindings:e.globalTextureBindings,defaultColor:_=>_.defaultTarget.colorTexture,defaultDepth:_=>_.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:y,autoGenerateMipmaps:x,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:y,label:"sceneDepth"}:void 0,sceneOutputs:h}),w=v.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),C=v.createDepth({label:"opaqueDepthCopy"}),D={renderer:t,opaqueColor:w,opaqueDepth:C},L=Zl(v,t);for(let _ of i)_.build(v,D);v.addPass(new ha({renderer:t,attachedOutputs:h})),v.addPass(new na({renderer:t,attachedOutputs:h})),v.addPass(new da({renderer:t,attachedOutputs:h}));for(let _ of s)_.build(v,D);v.addPass(new ca({renderer:t,opaqueDepthHandle:C})),v.addPass(new la({renderer:t,opaqueColorHandle:w})),v.addPass(new ua({renderer:t,opaqueColorHandle:w,attachedOutputs:h})),v.addPass(new aa({renderer:t,opaqueColorHandle:w,opaqueDepthHandle:C})),v.addPass(new ma({renderer:t,attachedOutputs:h}));for(let _ of o)_.build(v,D);let F=v.sceneColor;for(let _=0;_<f.length;_++){let S=f[_],M=f[_+1],V=M===void 0?null:v.createColor({autoGenerateMipmaps:M!=="outputPass"&&M.inputMips,format:d&&_>=n.length?"rgba8unorm":void 0,label:"effectChain"});S==="outputPass"?v.addPass(new $a({renderer:t,source:F,toneMapping:d,writes:V})):S.build(v,{...D,input:F,output:V}),V&&(F=V)}return v.compile(),{graph:v,handles:{opaqueColor:w,opaqueDepth:C,shadowMap:L}}}function Ql(t,e,r){for(let i of[...e,...r])if(!(i instanceof or))throw new Error(`${i.constructor.name}: the '${i.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&js(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function Zl(t,e){let r,i=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:i}),t.addPass(r),i}var Jl=new we,eh=new de;function ji(t,e,r){let{center:i,radius:s}=eh.setFromBox(e.getLocalBounds(Jl)),o=s>0?s:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),l=o/Math.sin(Math.min(c,a));t.near=l/100,t.far=l*100,t.position.set(i.x,i.y,i.z+l)}var dc=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var th={linear:xa,exponential:_a,exp2:ga},rh=-1,uc=new _r,Gt=new gr,Ht=new ee,et=new ee,Ge=new X,ih=new It,ar=class $i extends gs{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new us({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=Br.none;_fog=null;_fogBit=null;_environment=null;_envBit=Li;_meshSlots=new dc;meshes=new Lt("_allMeshIndex");_skinnedMeshes=new Lt("_skinnedMeshIndex");_morphedMeshes=new Lt("_morphedMeshIndex");_sceneBatch=new jr({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new jn;_shadowDataList=new va;_hasShadows=!1;_bonePit=new Gn;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:i,width:s,height:o,anchor:n,shadowQuality:a,shadowFilter:c,environment:l,background:d,toneMapping:h,exposure:u,fog:m,cull:g,composite:f,resolution:b,graph:x,passes:y,parent:v,autoResize:w,...C}={...$i.defaultOptions,...re(e)};this.events=new Fa(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=l??null,this.background=d??null,this._toneMapping=h,this.exposure=u,this._composite=f??!1,this.resolution=b??"inherit",this._buildGraph=x,y&&(this._passes=y.slice()),m&&(this.fog=m),this.anchor=n,this._width=s,this._height=o,this.autoResize=w,this.root=r??new Y,this._attach(this.root),this._sceneBatch.cull=g??"gpu",this.camera=i??new Qr,Object.assign(this,C),v?.addChild(this)}static from(e,r={}){let{scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c,light:l,...d}=r,h=new Wi({source:e,scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c}),u=d.camera??h.cameras[0],m=new $i({...d,root:h,camera:u});return u||(m.autoResize?m._frameOnResize=!0:ji(m.camera,h,m.width/m.height)),l!==!1&&!m.lights.length&&m.camera.addChild(new xt),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,ji(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,i=!1){let s=this._camera;if(s.getGlobalTransform(et,i),et.getInverse(et),Ge.copyFrom(e).applyAffineMatrix4(et),s.mode==="perspective"&&Ge.z>=0)return null;let o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=s.viewport,h=l*o,u=d*n;return!(h>0)||!(u>0)?(We("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(s.computeProjection(h/u,Ht),Ge.applyMatrix4(Ht),Gt.x=(a-this._anchor.x)*o+(Ge.x*.5+.5)*h,Gt.y=(c-this._anchor.y)*n+(.5-Ge.y*.5)*u,this.getGlobalTransform(uc,i).apply(Gt,r))}screenToRay(e,r=new It,i=!1){let s=this._camera,o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=s.viewport,h=l*o,u=d*n;if(!(h>0)||!(u>0))return We("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(uc,i).applyInverse(e,Gt);let m=(Gt.x-(a-this._anchor.x)*o)/h*2-1,g=1-(Gt.y-(c-this._anchor.y)*n)/u*2;return s.computeProjection(h/u,Ht),Ht.getInverse(Ht),Ge.set(m,g,rh).applyMatrix4(Ht),s.getGlobalTransform(et,i),s.mode==="perspective"?(et.extractPosition(r.origin),Ge.applyAffineMatrix4(et),r.direction.copyFrom(Ge).subtract(r.origin).normalize()):(Ge.z=0,Ge.applyAffineMatrix4(et,r.origin),r.direction.set(0,0,-1).transformDirection(et)),r}screenToWorld(e,r,i,s=!1){let o=this.screenToRay(e,ih,s);return typeof r=="number"?o.at(r,i):o.intersectPlane(r,i)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=Br[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?th[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?Li:e instanceof Ke?fa:pa;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof Ke||typeof e=="object"&&"skyColor"in e?e:Ne.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let i=0;i<e.length;i++){let s=e[i];if(!(!s._worldVisible||s.type==="ambient")){if(r>=32)return;if(r++,!!s.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let i=this._meshBatches[r],s=i.items;for(let o=0;o<s.length;o++)s[o]._batchDirty=!0;if(i._dirtyIndices){for(let o=0;o<s.length;o++)i._dirtyIndices[o]=o;i._dirtyCount=s.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,i=this._height,{x:s,y:o}=this._anchor;e.minX=-s*r,e.maxX=e.minX+r,e.minY=-o*i,e.maxY=e.minY+i}_attach(e,r=Ut(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let i=e._eventMode,s=i==="none"||!e._interactiveChildren||r===0?0:i==="static"||i==="dynamic"?2:r,o=e.children;for(let n=0;n<o.length;n++)this._attach(o[n],s);e instanceof nr?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof ae?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof Je&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&i!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let i=0;i<r.length;i++)this._detach(r[i]);if(e instanceof nr){let i=this._meshBatches.indexOf(e.batch);i>0&&(this._meshBatches.splice(i,1),this._meshBatchesDirtyId++)}else if(e instanceof ae){let i=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(i,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof Je){let i=this.lights.indexOf(e);i>-1&&this.lights.splice(i,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,i){let s=this.resolution==="inherit"?i:this.resolution,o=this._composite||s!==i;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:o,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):hc(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:Br[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===H.NONE)continue;let l=this.passByBit[c.bit];if(c.camera){if(l)continue}else if(l&&!l.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===H.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?i:s}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof ae&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),ht(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let i=this._morphedMeshes.items;for(let s=0;s<i.length;s++){let o=i[s]._morph;o._store?.freeSlot(o)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function mc(){Qt.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),Qt.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),Qt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),Qt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}Tt.add(vn,yn,Ro,Dn);Tt.mixin(Y,Oa);Tt.mixin(ar,Va);var sh=[{extension:{type:Ve.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-AZ2EBIAV.js")},{extension:{type:Ve.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-BQGAPLXZ.js")}];mc();Tt.add(...sh);var oh={gpu:`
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
`},nh={gpu:`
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
`},ah={gpu:`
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
`},ch={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},Xi=class fc extends or{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new nt({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new nt({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new nt({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:i,radius:s,levels:o,resolution:n,...a}={...fc.defaultOptions,...re(e)};super(a),this.levels=Math.max(1,Math.round(o)),this.resolution=n,this.threshold=r,this.intensity=i,this.radius=s}build(e,r){let i=e.sceneIsLinear?$s(r.renderer):void 0,s=[];for(let o=0;o<this.levels;o++)s.push(e.createColor({resolution:this.resolution/2**o,format:i,label:`bloomLevel${o}`}));e.addPass(new Ze({renderer:r.renderer,label:"bloom:bright",fragment:oh,uniforms:this._brightUniforms,reads:{color:r.input},writes:s[0]}));for(let o=1;o<this.levels;o++)e.addPass(new Ze({renderer:r.renderer,label:`bloom:down${o}`,fragment:nh,reads:{color:s[o-1]},writes:s[o]}));for(let o=this.levels-2;o>=0;o--)e.addPass(new Ze({renderer:r.renderer,label:`bloom:up${o}`,fragment:ah,uniforms:this._upUniforms,reads:{color:s[o+1]},writes:s[o],blendMode:"normal"}));e.addPass(new Ze({renderer:r.renderer,label:"bloom:combine",fragment:ch,uniforms:this._combineUniforms,reads:{color:r.input,color2:s[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};function lh(t=64){let e=document.createElement("canvas");e.width=e.height=t;let r=e.getContext("2d"),i=t/2,s=r.createRadialGradient(i,i,0,i,i,i);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=s,r.fillRect(0,0,t,t),Z.from(e)}var pc={dust:{tint:[10129280,8221800,11773846],alpha:.42,size:[16,46],life:[1.4,2.6],speed:[.12,.45],up:[.08,.3],drag:1.6,rise:.05,blend:"normal"},spark:{tint:[16769712,16761466,16774104],alpha:.95,size:[3,9],life:[.45,1],speed:[.4,1.3],up:[-.2,.5],drag:2.4,rise:-.3,blend:"add"}},Zr=class{constructor(e,r=1,i=160){this.layer=new fs,e.addChild(this.layer),this.tex=lh(),this.list=[],this.max=i,this.seed=1234567}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}burst(e,r,i,s=.5){let o=pc[e],n=()=>this.rnd(),a=([c,l])=>c+(l-c)*n();for(let c=0;c<i&&this.list.length<this.max;c++){let l=new xs(this.tex);l.anchor.set(.5),l.tint=o.tint[Math.floor(n()*o.tint.length)],l.blendMode=o.blend,this.layer.addChild(l);let d=n()*Math.PI*2,h=a(o.speed)*(.6+s*.6);this.list.push({s:l,K:o,p:[r[0]+(n()-.5)*.12,r[1]+(n()-.2)*.05,r[2]+(n()-.5)*.1],v:[Math.cos(d)*h,a(o.up)*(.5+s),Math.sin(d)*h*.5],t:0,life:a(o.life),size:a(o.size)*(.7+s*.4)})}}update(e,r){this.list=this.list.filter(i=>{if(i.t+=e,i.t>i.life)return i.s.destroy(),!1;let s=Math.exp(-i.K.drag*e);i.v[0]*=s,i.v[2]*=s,i.v[1]=i.v[1]*s+i.K.rise*e;for(let l=0;l<3;l++)i.p[l]+=i.v[l]*e;let[o,n]=r(i.p),a=i.t/i.life;i.s.position.set(o,n);let c=i.K===pc.dust?1+a*1.4:1-a*.5;return i.s.width=i.s.height=i.size*c,i.s.alpha=i.K.alpha*Math.min(1,i.t/.12)*(1-a)*(1-a*.3),!0})}};var hh=`{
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
}`,dh=`{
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
}`,qt={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:hh}},gpu:{fragment:{lobePostLighting:dh}}},uh={material:`{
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
  }`},mh={material:`{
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
  }`},tt={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>",clipArt:"vec4<f32>",clipFade:"vec4<f32>",clipShade:"vec4<f32>"}},gl:{fragment:uh},gpu:{fragment:mh}};var xc=[],Kt=[],Jr={};function yc(t){xc=t.bones,Kt=t.summon_overlays?t.planes.flatMap(e=>[e,{id:`${e.id}_u`,over:e.id,eps:.002,fade:"out",bones:e.bones,rough:e.rough,field:e.field}]):t.planes,Jr=Object.fromEntries(Kt.map(e=>[e.id,e]))}function ei(t,e,r,i,s){if(t.over)return ei(Jr[t.over],e,r,i,s)+t.eps;if(t.parent){let u=Math.min(1,Math.hypot(e-t.pivot[0],r-t.pivot[1])/t.reach),m=u*u*(3-2*u);return ei(Jr[t.parent],e,r,i,s)+t.eps+t.lift*m}let o=fh(t,e,r)+t.relief*(i-(s.mean[t.id]??.5));if(!t.join)return o;let n=t.join,a=Math.min(1,Math.hypot(e-n.at[0],r-n.at[1])/n.reach),c=a*a*(3-2*a),l=n.to||"torso",d=Jr[l],h=d.z+n.off+d.relief*(i-(s.mean[l]??.5));return h+(o-h)*c}var ii=2,rt=7.3,ti=t=>(rt-t)/rt;function fh(t,e,r){if(!t.root)return t.z;let i=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,s=Math.min(1,i),o=s*s*(3-2*s);return t.rootZ+(t.z-t.rootZ)*o}var yt=13,gc=95,_c=-.05;function vc(t){let[e,r]=t.card,[i,s,o,n]=t.art_rect,a=ii/e,c=r*a,[l,d]=t.offset||[0,0];return{s:a,H:c,aw:o,ah:n,ox:l,oy:d,full:!!t.space,x:u=>(i+u-e/2)*a,y:u=>(r/2-s-u)*a,artRect:[(i-e/2)*a,(r/2-s)*a,o*a,n*a],win:t.window?h(t.window):[(i-e/2)*a,(r/2-s)*a,o*a,n*a],bgRect:t.bg_box?h(t.bg_box):[(i-e/2)*a,(r/2-s)*a,o*a,n*a]};function h([u,m,g,f]){return[(u-e/2)*a,(r/2-m)*a,(g-u)*a,(f-m)*a]}}function ph(t,e,r,i){let s=Math.cos(t),o=Math.sin(t),n=Math.cos(e),a=Math.sin(e),c=Math.cos(r),l=Math.sin(r);return i[0]=c*n,i[1]=c*a*o-l*s,i[2]=c*a*s+l*o,i[3]=l*n,i[4]=l*a*o+c*s,i[5]=l*a*s-c*o,i[6]=-a,i[7]=n*o,i[8]=n*s,i}function gh(t,e,r){let i=t.r,s=e.r,o=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=i[n*3]*s[a]+i[n*3+1]*s[3+a]+i[n*3+2]*s[6+a];for(let n=0;n<3;n++)r.t[n]=i[n*3]*e.t[0]+i[n*3+1]*e.t[1]+i[n*3+2]*e.t[2]+t.t[n];return r}var Yi=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),ri=class{constructor(e,r={mean:{}},i=()=>!0){this.bones=xc.map(([s,o,n,a])=>{let c=Kt.find(g=>i(g.id)&&g.bones.includes(s))||Kt.find(g=>g.bones.includes(s)),[l,d]=n,[h,u]=a,m=c?ei(c,l,d,r.mean[c.id]??r.mean.torso??.5,r):.05;return{id:s,parent:o,headPx:[l,d],tailPx:[h,u],pivot:[e.x(l)*ti(m),e.y(d)*ti(m),m],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:Yi(),local:Yi()}}),this.byId=Object.fromEntries(this.bones.map(s=>[s.id,s]));for(let s of this.bones)s.p=s.parent?this.byId[s.parent]:null}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=Yi();for(let r of this.bones){let i=r.local,[s,o,n]=r.pivot;if(ph(r.rx,r.ry,r.rz,i.r),r.sc!==1)for(let a=0;a<9;a++)i.r[a]*=r.sc;i.t[0]=s+r.tx-(i.r[0]*s+i.r[1]*o+i.r[2]*n),i.t[1]=o+r.ty-(i.r[3]*s+i.r[4]*o+i.r[5]*n),i.t[2]=n+r.tz-(i.r[6]*s+i.r[7]*o+i.r[8]*n),r.p?(gh(r.p.world,i,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(i.r),r.world.t.set(i.t))}}};function _h(t,e,r,i){let s=i[0]-r[0],o=i[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*s+(e-r[1])*o)/(s*s+o*o||1)));return Math.hypot(t-r[0]-n*s,e-r[1]-n*o)}function Qi(t,e,r,i,s,o,n){let[a,c,l,d]=e,h=l-a,u=d-c,m=Math.ceil(h/yt),g=Math.ceil(u/yt),f=new Uint8Array(m*g);for(let N=0;N<g;N++)for(let B=0;B<m;B++){let k=0;for(let G=N*yt;G<Math.min(u,(N+1)*yt)&&!k;G+=2)for(let j=B*yt;j<Math.min(h,(B+1)*yt);j+=2)if(r[G*h+j]>40){k=1;break}f[N*m+B]=k}let b=new Uint8Array(m*g);for(let N=0;N<g;N++)for(let B=0;B<m;B++){let k=0;for(let G=-1;G<=1;G++)for(let j=-1;j<=1;j++){let ce=B+j,ye=N+G;ce>=0&&ye>=0&&ce<m&&ye<g&&f[ye*m+ce]&&(k=1)}b[N*m+B]=k}let x=new Int32Array((m+1)*(g+1)).fill(-1),y=0;for(let N=0;N<g;N++)for(let B=0;B<m;B++)if(b[N*m+B])for(let[k,G]of[[B,N],[B+1,N],[B,N+1],[B+1,N+1]])x[G*(m+1)+k]<0&&(x[G*(m+1)+k]=y++);let v=new Float32Array(y*3),w=new Float32Array(y*3),C=new Float32Array(y*2),D=new Float32Array(y),L=t.field&&n.fields?.[t.field]||n.field,F=L?L.bones.map(N=>o.byId[N]):t.bones.map(N=>o.byId[N]),_=Math.min(L?4:3,F.length),S=new Uint8Array(y*_),M=new Float32Array(y*_),V=(N,B)=>i[Math.min(u-1,Math.max(0,Math.round(B)))*h+Math.min(h-1,Math.max(0,Math.round(N)))]/255,O=(N,B)=>ei(t,a+N-s.ox,c+B-s.oy,V(N,B),n);for(let N=0;N<=g;N++)for(let B=0;B<=m;B++){let k=x[N*(m+1)+B];if(k<0)continue;let G=Math.min(h,B*yt),j=Math.min(u,N*yt),ce=a+G-s.ox,ye=c+j-s.oy,Wt=s.full?gc:Math.min(ce,ye,s.aw-ce,s.ah-ye),Fe=Math.max(0,Math.min(1,Wt/gc)),Se=Fe*Fe*(3-2*Fe),me=O(G,j);me=Math.min(me,_c+(me-_c)*Se),v[k*3]=s.x(ce)*ti(me),v[k*3+1]=s.y(ye)*ti(me),v[k*3+2]=me,D[k]=1-Se,C[k*2]=G/h,C[k*2+1]=j/u;let ve=6,Ie=(O(G+ve,j)-O(G-ve,j))/(2*ve*s.s),Pe=-(O(G,j+ve)-O(G,j-ve))/(2*ve*s.s),Ee=1/Math.hypot(Ie,Pe,1);if(w[k*3]=-Ie*Ee,w[k*3+1]=-Pe*Ee,w[k*3+2]=Ee,L){let q=L.sample(ce,ye);for(let se=0;se<_;se++)S[k*_+se]=q[se][0],M[k*_+se]=q[se][1];continue}let le=F.map((q,se)=>[se,Math.pow(1/(_h(ce,ye,q.headPx,q.tailPx)+35),4)]);if(t.join){let q=t.join,se=Math.min(1,Math.hypot(ce-q.at[0],ye-q.at[1])/q.reach),Te=se*se*(3-2*se),He=le.reduce((R,be)=>R+be[1],0);for(let R of le)R[1]=R[1]/He*Te;le[0][1]+=1-Te}le.sort((q,se)=>se[1]-q[1]);let st=0;for(let q=0;q<_;q++)st+=le[q][1];for(let q=0;q<_;q++)S[k*_+q]=le[q][0],M[k*_+q]=le[q][1]/st}let Q=[];for(let N=0;N<g;N++)for(let B=0;B<m;B++)if(b[N*m+B]){let k=x[N*(m+1)+B],G=x[N*(m+1)+B+1],j=x[(N+1)*(m+1)+B],ce=x[(N+1)*(m+1)+B+1];Q.push(k,j,G,G,j,ce)}return{rest:v,nrm:w,uvs:C,pin:D,wIdx:S,wVal:M,K:_,bones:F,indices:new Uint32Array(Q),count:y}}function bc(t,e,r){let{rest:i,nrm:s,pin:o,wIdx:n,wVal:a,K:c,bones:l,count:d}=t;for(let h=0;h<d;h++){let u=i[h*3],m=i[h*3+1],g=i[h*3+2],f=s[h*3],b=s[h*3+1],x=s[h*3+2],y=0,v=0,w=0,C=0,D=0,L=0;for(let S=0;S<c;S++){let M=a[h*c+S];if(M<.001)continue;let V=l[n[h*c+S]].world,O=V.r,Q=V.t;y+=M*(O[0]*u+O[1]*m+O[2]*g+Q[0]),v+=M*(O[3]*u+O[4]*m+O[5]*g+Q[1]),w+=M*(O[6]*u+O[7]*m+O[8]*g+Q[2]),C+=M*(O[0]*f+O[1]*b+O[2]*x),D+=M*(O[3]*f+O[4]*b+O[5]*x),L+=M*(O[6]*f+O[7]*b+O[8]*x)}let F=o[h];if(F>0){let S=Math.min(1,F*2.5);y+=(u-y)*F,v+=(m-v)*F,w+=(g-w)*S,C+=(f-C)*F,D+=(b-D)*F,L+=(x-L)*F}let _=1/(Math.hypot(C,D,L)||1);e[h*3]=y,e[h*3+1]=v,e[h*3+2]=w,r[h*3]=C*_,r[h*3+1]=D*_,r[h*3+2]=L*_}}function xh(t,e,r){let i=!1;for(let s=0,o=r.length-1;s<r.length;o=s++){let[n,a]=r[s],[c,l]=r[o];a>e!=l>e&&t<(c-n)*(e-a)/(l-a)+n&&(i=!i)}return i}function yh(t,e,r,i){let s=Float32Array.from(t),o=new Float32Array(e*r);if(i<1)return s;for(let n=0;n<3;n++){for(let a=0;a<r;a++){let c=a*e,l=0;for(let d=-i;d<=i;d++)l+=s[c+Math.min(e-1,Math.max(0,d))];for(let d=0;d<e;d++)o[c+d]=l/(2*i+1),l+=s[c+Math.min(e-1,d+i+1)]-s[c+Math.max(0,d-i)]}for(let a=0;a<e;a++){let c=0;for(let l=-i;l<=i;l++)c+=o[Math.min(r-1,Math.max(0,l))*e+a];for(let l=0;l<r;l++)s[l*e+a]=c/(2*i+1),c+=o[Math.min(r-1,l+i+1)*e+a]-o[Math.max(0,l-i)*e+a]}}return s}function Zi(t,e){let r=t.cell||4,[i,s]=e.space||e.art,[o,n]=e.offset||[0,0],a=Math.ceil(i/r),c=Math.ceil(s/r),l=new Int16Array(a*c).fill(-1),d=[t.default||"body"],h=t.regions.map(f=>{d.includes(f.bone)||d.push(f.bone);let b=f.poly.map(y=>y[0]),x=f.poly.map(y=>y[1]);return{...f,k:d.indexOf(f.bone),bb:[Math.min(...b),Math.min(...x),Math.max(...b),Math.max(...x)]}});for(let f=0;f<c;f++)for(let b=0;b<a;b++){let x=(b+.5)*r-o,y=(f+.5)*r-n;for(let v of h)if(!(x<v.bb[0]||x>v.bb[2]||y<v.bb[1]||y>v.bb[3])&&xh(x,y,v.poly)){l[f*a+b]=v.k;break}}let u=f=>f===0?t.default_blend??40:Math.max(...h.filter(b=>b.k===f).map(b=>b.blend??40)),m=d.map((f,b)=>{let x=new Float32Array(a*c);for(let y=0;y<x.length;y++)x[y]=l[y]===b||b===0&&l[y]<0?1:0;return yh(x,a,c,Math.round(u(b)/r/1.7))}),g=(f,b,x)=>{let y=Math.min(a-1.001,Math.max(0,(b+o)/r-.5)),v=Math.min(c-1.001,Math.max(0,(x+n)/r-.5)),w=Math.floor(y),C=Math.floor(v),D=y-w,L=v-C,F=C*a+w;return(f[F]*(1-D)+f[F+1]*D)*(1-L)+(f[F+a]*(1-D)+f[F+a+1]*D)*L};return{bones:d,label:l,gw:a,gh:c,cell:r,sample(f,b){let x=m.map((v,w)=>[w,g(v,f,b)]).sort((v,w)=>w[1]-v[1]).slice(0,4);for(let v of x)v[1]<.02&&(v[1]=0);let y=x.reduce((v,w)=>v+w[1],0)||1;return x[0][1]===0?[[0,1],[0,0],[0,0],[0,0]]:x.map(([v,w])=>[v,w/y]).concat([[0,0],[0,0],[0,0]]).slice(0,4)}}}var xe=new URLSearchParams(location.search),cr=location.hash.slice(1)||xe.get("card")||"blue-eyes-white-dragon",vh=`../../cards/pixi3d/${cr}.json`;addEventListener("hashchange",()=>location.reload());var ts=`../../cards/jobs/${cr}/`,vt=`${ts}layers/pixi3d/`,Ji=xe.has("capture"),si=xe.get("mode")||"",wc=xe.has("embed"),ue=.6,it=Math.PI/180,oi=Number(new URLSearchParams(location.search).get("self"))||.1,bh={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function ni(t){return new Promise((e,r)=>{let i=new Image;i.onload=()=>{let s=document.createElement("canvas");s.width=i.width,s.height=i.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0);let n=o.getImageData(0,0,i.width,i.height).data;e({w:i.width,h:i.height,d:n})},i.onerror=()=>r(new Error("load "+t)),i.src=t})}var es=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let i=0;i<r.length;i++)r[i]=t.d[i*4+e];return r};async function wh(){let t=document.getElementById("stage"),e=await fetch(vt+"layers.json").then(p=>{if(!p.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return p.json()}),i=(await fetch(vh).then(p=>{if(!p.ok)throw new Error("\u7F3A\u5C11\u914D\u7F6E\uFF1Acards/pixi3d/"+cr+".json");return p.json()})).viewer,s=si==="climb"&&i.climb?.fields?i.climb.fields:null;if(s)for(let p of i.planes)s[p.id]&&(p.field=p.id);yc(i),i.title&&(document.title=`${i.title} \xB7 PixiJS 3D`),document.querySelector(".bar a")?.setAttribute("href",`../#${cr}`);let o=xe.get("window")==="0"&&e.window;o&&(delete e.window,delete e.bg_box);let n=vc(e),a=Number(xe.get("dpr"))||Math.min(2,devicePixelRatio||1),c=new ws;await c.init({preference:xe.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:a,autoDensity:!0,autoStart:!Ji}),t.appendChild(c.canvas),document.body.dataset.renderer=c.renderer.name;let l=new Xi({intensity:.7,radius:.55}),d=new ar({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[l],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});c.stage.addChild(d);let h=new Zr(c.stage,a),u=d.camera,m=Number(xe.get("fitar"))||(si==="climb"&&i.climb?i.climb.fit_ar:i.fit_ar)||.9,g=p=>{let T=t.clientWidth/Math.max(1,t.clientHeight);return T>=m?p:2*Math.atan(Math.tan(p*it/2)*m/T)/it};u.fov=g(28),u.position.set(0,0,rt),u.lookAt({x:0,y:0,z:0});let f={x:0,y:0,z:0},b={y:1.1,back:-.5,look:.12,fov:2},x=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),y=new xt({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});y.position.set(-2.6,3.4,6),y.lookAt({x:0,y:0,z:0});let v=new xt({color:10467583,intensity:1.3});v.position.set(5,1.5,1.2),v.lookAt({x:0,y:0,z:0}),d.root.addChild(y,v);let w=new Y;d.root.addChild(w);let C=new Y;w.addChild(C);let D=new Y,L=new Y,F=p=>Cs.load(p),_=(xe.get("finish")||"secret")==="secret",[S,M,V,O]=await Promise.all([o?"face_artrect.png":"face.png","../fx.png",e.window?"bg.png":"../background.png","bg_n.png"].map(p=>F(vt+p))),Q=new Ce({baseColorTexture:S,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[qt]});Q.textures.foilMask=M,Q.data.foilMix=[1,1,.35,n.H/ii];let N=new ae({geometry:new sr({width:ii,height:n.H,flipV:!0}),material:Q,castShadow:!1});C.addChild(N);let[B,k,G,j]=n.win,ce=B+G/2,ye=k-j/2,[Wt,Fe,Se,me]=n.bgRect,ve=new Ce({baseColor:2763318,roughness:.85,metallic:0,extraBits:[tt]}),Ie=[],Pe=[],Ee=(p,T,I,E)=>C.addChild(new ae({geometry:new sr({width:p,height:T}),material:ve,position:I,rotation:E,castShadow:!1}));if(i.window_walls==="background"){let p=new Ce({baseColorTexture:V,roughness:.8,doubleSided:!0,emissive:{texture:V,color:16777215,strength:.5},extraBits:[tt]}),T=.015,I=k-j,E=B+G,P=(W,U,K)=>Pe.push(C.addChild(new ae({castShadow:!1,material:p,geometry:new te({positions:Float32Array.from(W.flat()),normals:Float32Array.from([K,K,K,K].flat()),uvs:Float32Array.from(U.flat()),indices:new Uint32Array([0,1,2,0,2,3])})})));P([[B,k,0],[B,k,-ue],[B,I,-ue],[B,I,0]],[[T,0],[0,0],[0,1],[T,1]],[1,0,0]),P([[E,k,0],[E,I,0],[E,I,-ue],[E,k,-ue]],[[1-T,0],[1-T,1],[1,1],[1,0]],[-1,0,0]),P([[B,k,0],[E,k,0],[E,k,-ue],[B,k,-ue]],[[0,T],[1,T],[1,0],[0,0]],[0,-1,0]),P([[B,I,0],[B,I,-ue],[E,I,-ue],[E,I,0]],[[0,1-T],[0,1],[1,1],[1,1-T]],[0,1,0]),Ie.push(p)}else Ee(ue,j,{x:B,y:ye,z:-ue/2},{x:0,y:Math.PI/2,z:0}),Ee(ue,j,{x:B+G,y:ye,z:-ue/2},{x:0,y:-Math.PI/2,z:0}),Ee(G,ue,{x:ce,y:k,z:-ue/2},{x:Math.PI/2,y:0,z:0}),Ee(G,ue,{x:ce,y:k-j,z:-ue/2},{x:-Math.PI/2,y:0,z:0});let le=new Ce({baseColorTexture:V,normalTexture:O,roughness:.75,emissive:{texture:V,color:16777215,strength:.5},extraBits:[qt,tt]});le.data.foilMix=[.34,.33,.33,me/Se];let st=new ae({geometry:new sr({width:Se,height:me,flipV:!0}),material:le,position:{x:Wt+Se/2,y:Fe-me/2,z:-ue},castShadow:!1});C.addChild(st),Pe.push(st),C.addChild(L),L.addChild(D);let q={mean:Object.fromEntries(e.planes.map(p=>[p.id,p.depth_mean]))};if(i.weights&&(q.field=Zi(i.weights,e)),i.weights&&s){q.fields={};for(let[p,T]of Object.entries(s)){let I=i.weights.regions.filter(E=>(T.keep?T.keep.includes(E.bone):!0)&&!(T.drop||[]).includes(E.bone));q.fields[p]=Zi({...i.weights,default:T.default??i.weights.default,default_blend:T.default_blend??i.weights.default_blend,regions:I},e)}}let se=p=>e.planes.some(T=>T.id===p),Te=new ri(n,q,se),He=Number(xe.get("seed"))||Math.random()*1e9|0,R,be=si==="climb"&&i.motion==="giant"&&!!i.climb;if(be){let[{configure:p},{Climb:T,configure:I}]=await Promise.all([import("./giant-3HCPCQ6C.js"),import("./climb-R2OXZSLJ.js")]);p(i),I(i),R=new T(Te,He,n,rt)}else if(i.motion==="giant"){let{Giant:p,configure:T}=await import("./giant-3HCPCQ6C.js");T(i),R=new p(Te,He)}else ho(i),R=new uo(Te,He);let bt=i.eye?.plane??"neck",lr=i.eye?.color??[1.6,.45,1.8],hr=new Set(i.cross_shadow||[]),oe=[],jt=new Ce({alphaMode:"mask",alpha:0,doubleSided:!0});for(let p of Kt){let T=e.planes.find(he=>he.id===p.id);if(!T)continue;let[I,E,P,W]=await Promise.all([F(`${vt}${p.id}.png`),F(`${vt}${p.id}_n.png`),ni(`${vt}${p.id}.png`),ni(`${vt}${p.id}_d.png`)]),U=si==="climb"&&i.climb?.erase?.[p.over||p.id];if(U){let[he,ke]=e.offset||[0,0],[Bt,Le]=T.box,Me=document.createElement("canvas");Me.width=P.w,Me.height=P.h;let pe=Me.getContext("2d");pe.putImageData(new ImageData(new Uint8ClampedArray(P.d),P.w,P.h),0,0),pe.globalCompositeOperation="destination-out";for(let Oe of i.weights.regions)U.includes(Oe.bone)&&(pe.beginPath(),Oe.poly.forEach(([mr,kt],Xt)=>(Xt?pe.lineTo:pe.moveTo).call(pe,mr+he-Bt,kt+ke-Le)),pe.closePath(),pe.fill());P={w:P.w,h:P.h,d:pe.getImageData(0,0,P.w,P.h).data},I=Z.from(Me)}let K=Qi(p,T.box,es(P,3),es(W,0),n,Te,q),A=new te({positions:Float32Array.from(K.rest),normals:Float32Array.from(K.nrm),uvs:K.uvs,indices:K.indices,dynamic:!0,quantizeNormals:!1}),z=p.id===bt||p.over===bt,ne=new Ce({baseColorTexture:I,normalTexture:E,normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:p.rough,metallic:.1,emissive:{texture:I,color:16777215,strength:oi},extraBits:z?[qt,tt,bh]:[qt,tt]}),ie=new ae({geometry:A,material:jt,castShadow:!p.over,receiveShadow:!1});if(p.over||D.addChild(ie),ne.data.foilMix=[.34,.33,.33,1],z&&e.eye){let[he,ke,Bt]=e.eye,[Le,Me,pe,Oe]=T.box;ne.data.eye=[(he-Le)/(pe-Le),(ke-Me)/(Oe-Me),Bt/(pe-Le),0],ne.data.eyeColor=[...lr,(Oe-Me)/(pe-Le)]}let fe=new ae({geometry:A,material:ne,castShadow:!1,receiveShadow:!0});i.summon_overlays&&(fe.position.z=oe.length*5e-4,ie.position.z=fe.position.z),D.addChild(fe),oe.push({p,pl:K,geometry:A,mat:ne,mesh:fe,caster:ie})}let rs=[];if(be){let p=i.climb.shaft_depth??3.8,T=B+G,I=k-j,E=G,P=.012,W=new Ce({baseColorTexture:V,roughness:.85,doubleSided:!0,emissive:{texture:V,color:16777215,strength:.5},extraBits:[tt]}),U=new Ce({baseColor:328968,roughness:1,extraBits:[tt]}),K=(z,ne,ie,fe=W)=>{let he=new ae({castShadow:!1,material:fe,visible:!1,geometry:new te({positions:Float32Array.from(z.flat()),normals:Float32Array.from([ie,ie,ie,ie].flat()),uvs:Float32Array.from(ne.flat()),indices:new Uint32Array([0,1,2,0,2,3])})});C.addChild(he),rs.push(he)},A=-E;K([[B,k,0],[T,k,0],[T,k,A],[B,k,A]],[[0,0],[1,0],[1,1],[0,1]],[0,-1,0]),K([[B,k,A],[T,k,A],[T,k,-p],[B,k,-p]],[[0,1-P],[1,1-P],[1,1],[0,1]],[0,-1,0]),K([[B,I,0],[B,k,0],[B,k,A],[B,I,A]],[[0,0],[P,0],[P,1],[0,1]],[1,0,0]),K([[B,I,A],[B,k,A],[B,k,-p],[B,I,-p]],[[0,1-P],[P,1-P],[P,1],[0,1]],[1,0,0]),K([[T,k,0],[T,I,0],[T,I,A],[T,k,A]],[[1-P,0],[1,0],[1,1],[1-P,1]],[-1,0,0]),K([[T,k,A],[T,I,A],[T,I,-p],[T,k,-p]],[[1-P,1-P],[1,1-P],[1,1],[1-P,1]],[-1,0,0]),K([[B,I,0],[B,I,-p],[T,I,-p],[T,I,0]],[[0,1-P],[0,1],[1,1],[1,1-P]],[0,1,0]),K([[B,I,-p],[B,k,-p],[T,k,-p],[T,I,-p]],[[0,0],[0,1],[1,1],[1,0]],[0,0,1],U),Ie.push(W,U),window.__shaftMat=W}let De=null;if(i.print_ring&&e.bg_box&&e.window&&xe.get("print")!=="0")try{let p=`${ts}layers/window/`,[T,I,E,P]=await Promise.all([F(p+"monster.png"),ni(p+"monster.png"),ni(`${vt}torso_d.png`),new Promise((ot,Mt)=>{let Rt=new Image;Rt.onload=()=>ot(Rt),Rt.onerror=Mt,Rt.src=`${vt}torso_n.png`})]),[W,U]=e.card,[K,A]=e.art_rect,[z,ne]=e.offset||[0,0],[ie,fe]=e.bg_box,he=[ie-K+z,fe-A+ne,ie-K+z+I.w,fe-A+ne+I.h],ke=e.planes.find(ot=>ot.id==="torso").box,Bt=new Uint8Array(I.w*I.h);for(let ot=0;ot<I.h;ot++)for(let Mt=0;Mt<I.w;Mt++){let Rt=Math.min(E.w-1,Math.max(0,he[0]+Mt-ke[0])),Bc=Math.min(E.h-1,Math.max(0,he[1]+ot-ke[1]));Bt[ot*I.w+Mt]=E.d[(Bc*E.w+Rt)*4]}let Le=document.createElement("canvas");Le.width=I.w,Le.height=I.h;let Me=Le.getContext("2d");Me.fillStyle="rgb(128,128,255)",Me.fillRect(0,0,I.w,I.h),Me.drawImage(P,ke[0]-he[0],ke[1]-he[1]);let pe={id:"print",over:"torso",eps:0,bones:[],rough:.4},Oe=Qi(pe,he,es(I,3),Bt,n,Te,q),mr=new te({positions:Float32Array.from(Oe.rest),normals:Float32Array.from(Oe.nrm),uvs:Oe.uvs,indices:Oe.indices,dynamic:!0,quantizeNormals:!1}),kt=new Ce({baseColorTexture:T,normalTexture:Z.from(Le),normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:.4,metallic:.1,emissive:{texture:T,color:16777215,strength:oi},extraBits:[qt,tt]});kt.data.foilMix=[.34,.33,.33,1],kt.data.foil=0;let Xt=new ae({geometry:mr,material:kt,castShadow:!1,receiveShadow:!0});Xt.position.z=(oe.length+1)*5e-4,D.addChild(Xt),De={p:pe,pl:Oe,geometry:mr,mat:kt,mesh:Xt}}catch(p){console.warn("print ring unavailable:",p.message)}if(window.__verts=oe.reduce((p,T)=>p+T.pl.count,0),xe.has("nomonster"))for(let p of oe)p.mesh.visible=p.caster.visible=!1;let is=xe.get("only")?.split(","),ss=p=>!is||is.includes(p.p.over||p.p.id);for(let p of oe)ss(p)||(p.mesh.visible=!1);let Tc=oe.filter(p=>p.p.id===bt||p.p.over===bt).map(p=>p.mat),Cc=[ve,le,...Ie,...oe.map(p=>p.mat),...De?[De.mat]:[]],os=[B,k,B+G,k-j],[ns,as,Dc,Sc]=n.artRect,cs=[ns,as,ns+Dc,as-Sc],wt=1,ai=!0,ci=0,Ic=()=>{let p=C.getGlobalTransform?C.getGlobalTransform():C.worldTransform,T=p.elements??p.data??p,I=[T[0],T[1],T[2],0],E=[T[4],T[5],T[6],0],P=[T[8],T[9],T[10],0],W=u.position,U=[I[0]*W.x+I[1]*W.y+I[2]*W.z,E[0]*W.x+E[1]*W.y+E[2]*W.z,P[0]*W.x+P[1]*W.y+P[2]*W.z,0],K=R.shade?[...R.shade,1]:[1,0,1,0];for(let z of Cc)z.data.clipR0=I,z.data.clipR1=E,z.data.clipR2=P,z.data.clipCam=U,z.data.clipWin=os,z.data.clipArt=cs,z.data.clipShade=K;let A=De&&wt>.999?1:0;for(let z of oe)z.mat.data.clipFade=[0,A,ci,0];De&&(De.mat.data.clipFade=[0,2,ci,0],De.mat.data.baseColor=[1,1,1,wt],De.mat.emissive&&(De.mat.emissive.strength=oi*wt),De.mesh.visible=ai&&wt>.002)},ls=p=>{Q.data.foil=p?.75:0,le.data.foil=p?.55:0;for(let T of oe)T.mat.data.foil=0;document.querySelectorAll("[data-finish]").forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.finish==="secret"===p)))};if(ls(_),document.querySelectorAll("[data-finish]").forEach(p=>p.addEventListener("click",()=>ls(p.dataset.finish==="secret"))),xe.get("spine")==="1")try{let{createSpineDriver:p}=await import(new URL("../src/spine-driver.js",import.meta.url).href);R.spine=await p(ts,cr,n,R),document.body.dataset.spine="1"}catch(p){console.warn("Spine unavailable, own skeleton only:",p.message),document.body.dataset.spine="missing"}let $={x:0,y:0,tx:0,ty:0},dr=xe.get("pose")?.split(",").map(Number),ur=-1e9,Be={on:!1,x:0,y:0,moved:0};t.addEventListener("pointerdown",p=>{be&&(Be.on=!0,Be.x=p.clientX,Be.y=p.clientY,Be.moved=0,t.setPointerCapture?.(p.pointerId))}),t.addEventListener("pointerup",()=>{Be.on=!1}),t.addEventListener("pointermove",p=>{let T=t.getBoundingClientRect(),I=(p.clientX-T.left)/T.width*2-1,E=(p.clientY-T.top)/T.height*2-1;if(be){if(!Be.on)return;let P=p.clientX-Be.x,W=p.clientY-Be.y;Be.x=p.clientX,Be.y=p.clientY,Be.moved+=Math.abs(P)+Math.abs(W);let U=R.tilt>.1?12:35;$.ty=Math.max(-50,Math.min(50,$.ty+P*.25)),$.tx=Math.max(-U,Math.min(U,$.tx+W*.2)),ur=performance.now()+4e3;return}$.ty=I*24,$.tx=E*16,ur=performance.now(),R.pointer=[I,E]}),t.addEventListener("pointerleave",()=>{R.pointer=null}),t.addEventListener("click",()=>{be&&Be.moved>6||R.poke()});let hs=window.__prof={ms:0,verts:0},li=(p,T)=>{let I=performance.now();if(!dr&&!Ji&&T-ur>2500){let A=(R.camK!=null?1-.55*R.camK:1)*(be?.5:1);$.tx=Math.sin(T/1500)*8*A,$.ty=Math.sin(T/2100)*18*A}let E=1-Math.exp(-p*7);if($.x+=($.tx-$.x)*E,$.y+=($.ty-$.y)*E,be){w.rotation.set(0,$.y*it,0),C.rotation.set(-(R.tilt||0)+$.x*it,0,0);let A=R.box,z=R.faceY??0,ne=R.faceK||0;L.position.set(0,z,0),L.rotation.set(0,0,-$.y*it*.8*ne),D.rotation.set(A.rx,0,0),D.position.set(A.x,A.y-z,A.z);for(let ie of Pe)ie.visible=!R.shaft;for(let ie of rs)ie.visible=!!R.shaft;window.__shaftMat&&(window.__shaftMat.emissive.strength=.5+(R.flashOut??0)*2.2)}else C.rotation.set($.x*it,$.y*it*(1-.75*(R.faceOn||0)),0);R.spine?.update(p),R.step(p),Te.update();for(let A of De&&De.mesh.visible?[...oe,De]:oe)bc(A.pl,A.geometry.positions,A.geometry.normals),A.geometry.attributes.aPosition.buffer.update(),A.geometry.attributes.aNormal.buffer.update();let P=R.ringK??(R.mode==="in"&&!R.plan?1:0);wt=R.ringK!=null?P:wt+(P-wt)*Math.min(1,p*6),hs.ms+=(performance.now()-I-hs.ms)*.05;for(let A of Tc){let z=A.data.eye;z&&(A.data.eye=[z[0],z[1],z[2],.4+R.glow*3.2])}let W=R.P[2]>.03&&R.P[2]<.45;for(let A of oe)hr.has(A.p.id)&&(A.caster.castShadow=!W);for(let A of oe)if(A.p.fade==="out"){if(xe.get("relit")==="0"){A.mesh.visible=!1;continue}let[z,ne]=i.summon_fade||[.15,.55],ie=Math.max(0,Math.min(1,(R.P[2]-z)/(ne-z))),fe=R.fadeK??ie*ie*(3-2*ie);A.mat.data.baseColor=[1,1,1,fe],A.mat.emissive&&(A.mat.emissive.strength=oi*fe),A.mesh.visible=ai&&ss(A)&&fe>.002}let U=R.flashOut??R.flash;if(le.emissive&&(le.emissive.strength=.5+U*1.4),l.intensity=.7+U*.5,R.view){let A=R.view,z=$t(A.target),ne=A.pitch*it;f.x=z[0],f.y=z[1],f.z=z[2],u.position.set(z[0]+R.shake.x*.03,z[1]+A.dist*Math.sin(ne)+R.shake.y*.03,z[2]+A.dist*Math.cos(ne)),u.lookAt(f),u.fov=g(A.fov-2.2*(R.fovKick||0)),C.position.set(0,0,-.02*R.jolt)}else if(R.camK==null)u.position.set(R.shake.x*.03,R.shake.y*.03,rt),u.fov=g(28);else{let A=x(R.camK);u.position.set(R.shake.x*.03,R.shake.y*.03-b.y*A,rt-b.back*A),f.y=b.look*A,f.x=0,f.z=0,u.lookAt(f),u.fov=g(28+b.fov*A-2.2*R.fovKick),C.position.y=-.025*R.jolt}if(Ic(),R.events?.length)for(let A of R.events.splice(0))Pc(A);h.update(p,hi);let K=R.t;y.position.set(-2.6+Math.sin(K*.23)*1.2,3.4+Math.cos(K*.17)*.6,6),y.lookAt({x:0,y:0,z:0})};dr&&($.x=$.tx=dr[0],$.y=$.ty=dr[1]);function ds(p,T,I){if(!p)return[n.x(T),n.y(I),.01];let E=Te.byId[p],P=E.pivot[2],W=(rt-P)/rt,U=E.world,K=[n.x(T)*W,n.y(I)*W,P];return[0,1,2].map(A=>U.r[A*3]*K[0]+U.r[A*3+1]*K[1]+U.r[A*3+2]*K[2]+U.t[A])}function $t(p,T=C){let I=T.getGlobalTransform?T.getGlobalTransform():T.worldTransform,E=I.elements??I.data??I;return[0,1,2].map(P=>E[P]*p[0]+E[4+P]*p[1]+E[8+P]*p[2]+E[12+P])}function hi(p){let T=t.getBoundingClientRect(),I=u.position,E=f,P=[E.x-I.x,E.y-I.y,E.z-I.z],W=Math.hypot(...P);P=P.map(ke=>ke/W);let U=[P[1]*0-P[2]*1,P[2]*0-P[0]*0,P[0]*1-P[1]*0],K=Math.hypot(...U);U=U.map(ke=>ke/K);let A=[U[1]*P[2]-U[2]*P[1],U[2]*P[0]-U[0]*P[2],U[0]*P[1]-U[1]*P[0]],z=[p[0]-I.x,p[1]-I.y,p[2]-I.z],ne=z[0]*U[0]+z[1]*U[1]+z[2]*U[2],ie=z[0]*A[0]+z[1]*A[1]+z[2]*A[2],fe=z[0]*P[0]+z[1]*P[1]+z[2]*P[2],he=Math.tan(u.fov*it/2);return[T.width/2+ne/(fe*he*T.width/T.height)*T.width/2,T.height/2-ie/(fe*he)*T.height/2]}function Pc(p){let T=i.giant||{},I=p.at==="feet"?(T.feet||[]).map(E=>["root",...E]):p.at==="window"?(T.window||[]).map(E=>[null,...E]):p.at==="rim"?(i.climb?.rim||[]).map(E=>[null,...E]):Array.isArray(p.at)?[[null,...p.at]]:T.points?.[p.at]?[[p.at,...T.points[p.at]]]:[];p.card&&I.push(["card"]);for(let[E,P,W]of I){let U=E==="card"?$t(p.card,C):$t(ds(E,P,W),E?D:C);p.dust&&h.burst("dust",U,Math.round(p.dust/I.length),p.s||.5),p.spark&&h.burst("spark",U,Math.round(p.spark/I.length),p.s||.5)}}if(Ji?(window.cap={motion:R,rot:$,step(p,T=1){for(let I=0;I<T;I++)li(p,0);c.render()},setRot(p,T){$.x=$.tx=p,$.y=$.ty=T},poke:()=>R.poke(),trigger:(p,T)=>R.trigger(p,T,1),auto(p){R.auto=p},pose(p){R.pose=p},screen(p,T,I){let E=ds(p,T,I);return[...hi($t(E,D)),E[2]]},config:()=>i,behind(p){ci=p?1:0},monster(p){ai=p;for(let T of oe)T.p.fade!=="out"&&(T.mesh.visible=p)},windowScreen(){let p=([T,I,E,P])=>[[T,I],[E,I],[E,P],[T,P]].map(([W,U])=>hi($t([W,U,0])));return{window:p(os),art:p(cs)}}},li(0,0),c.render(),window.captureReady=!0):c.ticker.add(p=>li(Math.min(p.deltaMS,50)/1e3,performance.now())),wc){let p=0,T=()=>{if(clearTimeout(p),$.tx=$.ty=0,ur=performance.now(),be)return R.start();R.mode==="out"?(R.toggle(),p=setTimeout(()=>{R.mode!=="out"&&R.toggle()},1800)):R.toggle()};addEventListener("message",I=>{I.origin===location.origin&&I.data?.hcf==="replay"&&T()}),setTimeout(T,450),parent.postMessage({hcf:"s3d",state:"ready",renderer:c.renderer.name},location.origin)}window.__fps={frames:0,t0:performance.now()},c.ticker.add(()=>{window.__fps.frames++})}wh().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message,wc&&parent.postMessage({hcf:"s3d",state:"error",message:t.message},location.origin)});
