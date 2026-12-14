import"./chunk-I4FQNEO6.js";import{a as no,b as ao,e as go}from"./chunk-AWRDKU6G.js";import{$a as fo,A as Ls,Aa as Js,B as Os,Ba as or,C as Vs,Ca as eo,Da as to,E as W,Ea as ro,F as Le,G as ye,Ga as Mr,H as Ut,Ha as io,I as Ns,Ia as so,J as zs,Ja as oo,K as Us,L as Gs,M as Hs,N as qs,Na as co,O as Ks,Oa as Pt,Va as lo,Wa as ho,Xa as uo,Y as Ws,Z as ir,_ as sr,_a as mo,a as gi,ab as wi,b as J,ba as kr,bb as po,c as Bs,ca as Ye,d as ks,db as Rr,e as Ir,ea as vi,eb as _o,f as lt,fa as bi,g as Ms,h as Pr,ha as js,i as Xe,j as ne,k as ht,ka as $s,l as Rs,m as pe,n as As,o as dt,p as Fs,q as ee,qa as ut,r as yi,ra as mt,ta as It,ua as Xs,va as Qe,wa as Ys,x as Br,xa as Qs,z as Es,za as Zs}from"./chunk-OGFINP4D.js";import{a as vo}from"./chunk-4FMKNTH6.js";import{a as xo,h as yo}from"./chunk-P5NI7FLR.js";import{e as Cs,f as Cr}from"./chunk-XFOYYSYP.js";import{b as Dr}from"./chunk-XRCRXIQD.js";import"./chunk-F3Q4DUOW.js";import{a as Ps}from"./chunk-Q2WBALNZ.js";import{g as rr,k as Is}from"./chunk-JHHEGWGO.js";import"./chunk-367KAH2U.js";import{b as ct,n as Ss}from"./chunk-I2ZM75GX.js";import{a as ys,j as Tr,p as bs,q as ws,r as xi,s as Ts,t as Ds,w as Sr}from"./chunk-XXB7WEYN.js";import"./chunk-7UXCF2DN.js";import"./chunk-TRB2O2F4.js";import"./chunk-7PQMMIO2.js";import"./chunk-YWNNKYEG.js";import"./chunk-HSSJOAZK.js";import"./chunk-3TSDBUWL.js";import{A as wr,C as vs,E as ie,Q as Nt,R as $e,T as at,V as Ke,W as tr,X as zt,a as ze,b as St,d as Ue,e as _r,f as xr,g as yr,h as vr,n as oe,o as br,q as Vt,w as de,x as _i}from"./chunk-E7WXTQDG.js";import"./chunk-EK7ODJWE.js";var bo=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],i=r.times[r.times.length-1];i>t&&(t=i)}return t}};var ae=class Ar extends zt{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return Ar._empty??=(()=>{let e=new Ar({attributes:{}});return e.destroy=wr,e})()}bounds3D;boundsSphere;get vertexCount(){return qs(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new Ut("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),i="";for(let s=0;s<r.length;s++){let o=r[s],n=e[o];n.instance||(i+=`${o}:${n.format}|`)}return this._attributeKey=i,i}constructor(e){e={...Ar.defaultOptions,...e};let{positions:r,uvs:i,normals:s,tangents:o,joints:n,weights:a,colors:c,colors1:l}=e,d=e.shrinkBuffersToFit,h={};if(e.attributes)h=e.attributes;else if(e.interleave)h=Hs(e,d);else{let u=(m,g,f,w,x)=>{let y=zs(m,g,f,w,x);if(!y)return;let v=new tr({data:y.data,label:`attribute-mesh-${g.toLowerCase().substring(1)}`,shrinkToFit:d,usage:Ke.VERTEX|Ke.COPY_DST});h[g]={buffer:v,format:y.format,stride:y.size*y.data.BYTES_PER_ELEMENT,offset:0}};u(r,"aPosition",3),u(i,"aUV",2),u(s,"aNormal",3,"norm",e.quantizeNormals??!0),u(o,"aTangent",4,"norm",e.quantizeTangents??!0),u(n,"aJoints",4,"int"),u(a,"aWeights",4,"norm"),u(c,"aColor",4,"norm"),u(l,"aColor1",4,"norm")}if(super({attributes:h,indexBuffer:e.indices instanceof tr?e.indices:Ks(e.indices,h,d),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(u=>!!u.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:u,format:m}=Ns(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Gs(u)}else this.bounds3D=new pe;this.boundsSphere=new ye().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let s=0;s<r.length;s++)r[s].unload();if(super.unload(),e===null&&!this.dynamic)return;let i=this._meshes.items;for(let s=0;s<i.length;s++)i[s]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function wo(t){return t.geometry instanceof ae}function Fr(t,e){return e===null?null:typeof e=="string"?e==="box"?wo(t)?t.geometry.bounds3D:Fs(t,new pe,!1):e==="geometry"?wo(t)?t.geometry:(oe("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(oe(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof pe?e:e instanceof ye?e.radius<0?(oe("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof ae||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(oe("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var Ti=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var Ci=new ye,me=class To extends ee{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=ae.EMPTY,material:i=It.EMPTY,skeleton:s,castShadow:o,receiveShadow:n,billboardMode:a,weights:c,hitVolume:l,width:d,height:h,depth:u,parent:m,...g}={...To.defaultOptions,...de(e)};super({label:"Mesh3D",...g}),this._geometry=r,this._material=i,this._updatePlaceholderMask(),this.skeleton=s,o&&(this._enabledPassBits=W.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new Ti(c??new Float32Array(r.morphTargetCount))),l!==void 0&&(this.hitVolume=l),d!==void 0&&(this.width=d),h!==void 0&&(this.height=h),u!==void 0&&(this.depth=u),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=Fr(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,i=r>0?new Ti(new Float32Array(r)):void 0;this._morph=i;let s=this._view3d;s&&(e&&!i?s._morphedMeshes.remove(this):!e&&i&&s._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===ae.EMPTY||this._material===It.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&W.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(W.SHADOW):this._disablePassBit(W.SHADOW)}enablePass(e){this._enablePassBit(yi.getOrAllocate(e))}disablePass(e){let r=yi.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(W.TRANSPARENT|W.TRANSMISSION)?r&~W.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new ye;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(Ci.copyFrom(r.boundsSphere),Ci.radius+=r._morphBoundsExpansion,Ci.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,i=this.worldTransform;if(r.writeWorldTransform(e,i.elements64),r.writesSpheres){let s=this._geometry;r.writeBoundingSphere(e,i.elements,0,s,this._morph?s._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,dt(e,"geometry")&&this._destroyGeometry(),dt(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var Co=class Er{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let i=0;i<r.tracks.length;i++)r.tracks[i].valueSize>Er._scratchBuffer.length&&(Er._scratchBuffer=new Float32Array(r.tracks[i].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,i=this.time+e*this.animationSpeed;(i>=r||i<0)&&(this.loop?r>0?(i%=r,i<0&&(i+=r),this._looped=!0):i=0:(i=i<0?0:r,this._completed=!0,this.stop())),this.time=i;let s=this.weight;if(s===0)return;let o=Er._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let l=0;l<n.length;l++){let d=n[l],h=a[l];if(!h)continue;let u=c[l];if(!h.dirty)c[l]=d.evaluate(this.time,u,h.values),h.weight=s,h.dirty=!0;else{c[l]=d.evaluate(this.time,u,o);let m=h.weight+s;m>0&&d.blendInto(h.values,o,s/m),h.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,i=this._trackIndices;for(let s=0;s<e.length;s++){let o=r[s];i[s]=e[s].evaluate(this.time,i[s],o.values),o.binding.apply(o.values)}}};var Te=class{};var Do=class extends Te{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let i=0;i<r;i++)e[i]=t[i]}};var So=class extends Te{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var Io=class extends Te{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],i=t[2],s=t[3],o=e*e+r*r+i*i+s*s;if(o===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(o);this._target.set(e*n,r*n,i*n,s*n)}};var Po=class extends Te{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Bo=class extends Te{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,i=t[0],s=t[1],o=t[2],n=t[3],a=i*i+s*s+o*o+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=i*c,r[e+1]=s*c,r[e+2]=o*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var ko=class extends Te{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Mo=class extends Te{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var Ro=class extends Te{apply(){}};function Ao(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let s=t.boneIndex;switch(t.channel){case"position":return new Po(t.skeleton,s*3);case"quaternion":return new Bo(t.skeleton,s*4);case"scale":return new ko(t.skeleton,s*3)}}let e=t.target;if(!e)return new Ro;let r=t.channel,i=e[r];return i instanceof J||i instanceof As?new Mo(i):i instanceof ht||i instanceof Rs?new Io(i):typeof i=="number"?new So(e,r):Kc(i)?new Do(i):new Ro}function Kc(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var Fo=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var Eo=class Lo{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:i,nodeMap:s,autoUpdate:o,autoPlay:n}={...Lo.defaultOptions,...de(e)};this.target=r,this._nodeMap=s,this._autoUpdate=o,i&&this.addAnimations(i);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,i])=>this._animations.set(r,i)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let i=0;i<e.length;i++)e[i].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let i=this._animations.get(e);if(!i)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=i}let r=this._stateCache.get(e);return r||(r=new Co(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let i=0;i<r.length;i++)e._accumulators[i]=this._getAccumulator(r[i])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,i=this._states,s=i.length;this._updating=!0;for(let a=0;a<s;a++)i[a]._update(r);let o=this._accumulatorList,n=o.length;for(let a=0;a<n;a++){let c=o[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<s;a++)if(i[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let i=0;i<e.length;i++)e[i].playing&&(e[r++]=e[i]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(xi.shared.add(this._onTick,void 0,ws.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(xi.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let i=r.split("."),s=i.pop(),o=i.join("."),n,a,c=-1;if(this._nodeMap){let h=parseInt(o,10);if(!isNaN(h)){let u=this._nodeMap[h];u&&(u instanceof ee?n=u:(a=u.skeleton,c=u.boneIndex))}}if(!n&&!a){let h=Oo(this.target,o);n=h?.node,a=h?.skeleton,c=h?.boneIndex??-1}let l=Ao({target:n,channel:s,skeleton:a,boneIndex:c}),d=new Fo(l,e.valueSize);return this._accumulators[r]=d,this._accumulatorList.push(d),d}};function Oo(t,e){if(t.label===e)return{node:t};if(t instanceof me&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let i=Oo(r,e);if(i)return i}}function Wc(t,e,r){let i=0,s=r;for(;s-i>1;){let o=i+s>>1;t[o]<=e?i=o:s=o}return i}var Gt=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let i=this.valueSize;for(let s=0;s<i;s++)t[s]+=(e[s]-t[s])*r}evaluate(t,e,r){let i=this.times,s=this.values,o=i.length,n=this.valueSize;if(t<=i[0]){if(this.interpolation==="CUBICSPLINE"){let h=n;for(let u=0;u<n;u++)r[u]=s[h+u]}else for(let h=0;h<n;h++)r[h]=s[h];return 0}if(t>=i[o-1]){if(this.interpolation==="CUBICSPLINE"){let h=(o-1)*3*n+n;for(let u=0;u<n;u++)r[u]=s[h+u]}else{let h=(o-1)*n;for(let u=0;u<n;u++)r[u]=s[h+u]}return o-2}for(i[e]>t&&(e=Wc(i,t,e));e<o-1&&i[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let h=e*n;for(let u=0;u<n;u++)r[u]=s[h+u];return e}let c=i[e],l=i[a]-c,d=(t-c)/l;return this.interpolate(e,a,d,l,r),e}interpolate(t,e,r,i,s){let o=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,l=e*a,d=r*r,h=d*r,u=3*d-2*h,m=h-d,g=1-u,f=m-d+r;for(let w=0;w<n;w++){let x=o[c+n+w],y=o[c+n*2+w]*i,v=o[l+w]*i,T=o[l+n+w];s[w]=g*x+f*y+u*T+m*v}}else{let a=t*n,c=e*n;for(let l=0;l<n;l++){let d=o[a+l],h=o[c+l];s[l]=d+(h-d)*r}}}};var Vo=class extends Gt{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let i=t[0],s=t[1],o=t[2],n=t[3],a=e[0],c=e[1],l=e[2],d=e[3];i*a+s*c+o*l+n*d<0&&(a=-a,c=-c,l=-l,d=-d),t[0]=i+(a-i)*r,t[1]=s+(c-s)*r,t[2]=o+(l-o)*r,t[3]=n+(d-n)*r}interpolate(t,e,r,i,s){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,i,s);let o=s[0],n=s[1],a=s[2],c=s[3],l=1/Math.sqrt(o*o+n*n+a*a+c*c);s[0]*=l,s[1]*=l,s[2]*=l,s[3]*=l}else ht.slerpFlat(s,0,this.values,t*4,this.values,e*4,r)}};var Lr=class extends Gt{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,i,s){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,i,s);return}let o=this.values,n=t*3,a=e*3,c=o[n],l=o[n+1],d=o[n+2];s[0]=c+(o[a]-c)*r,s[1]=l+(o[a+1]-l)*r,s[2]=d+(o[a+2]-d)*r}};var No=["right","left","top","bottom","front","back"],zo={extension:{type:ze.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return lt(t,".cubemap")},async load(t,e,r){let i=await(await fetch(t)).json(),s=t.substring(0,t.lastIndexOf("/")+1),o=await Promise.all(No.map(async c=>{let l=s+i[c];return[c,await r.load({src:l,parser:"texture"})]})),n=Object.fromEntries(o),a=Dr.basename(t,".cubemap");return Xe.from({faces:n,label:a})},async unload(t,e,r){let i=t.source.faces,s=No.map(o=>i[o]._sourceOrigin);t.destroy(!0),await r.unload(s)}};var Or={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function Vr(t,e){if(e!==3)return t;let r=t.constructor,i=t.length/3,s=new r(i*4),o=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<i;n++){let a=n*3,c=n*4;s[c]=t[a],s[c+1]=t[a+1],s[c+2]=t[a+2],s[c+3]=o}return s}var Di={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var jc="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",$c;function Uo(){return $c??=URL.createObjectURL(new Blob([jc],{type:"text/javascript;charset=utf-8"}))}var Ze,Xc=0,Nr={},Ht={};function Go(t){for(let e in Ht)Ht[e](new Error(`Draco worker: ${t}`)),delete Nr[e],delete Ht[e];Ze?.terminate(),Ze=void 0}function Yc(){return Ze||(Ze=new Worker(Uo()),Ze.onmessage=t=>{let{id:e,success:r,indices:i,attributes:s,error:o}=t.data;r&&i&&s?Nr[e]?.({indices:i,attributes:s}):Ht[e]?.(new Error(o??"Draco decode failed")),delete Nr[e],delete Ht[e]},Ze.onerror=t=>Go(t.message||"uncaught error"),Ze.onmessageerror=()=>Go("message deserialization failed"),Ze.postMessage({type:"init",jsUrl:Di.jsUrl,wasmUrl:Di.wasmUrl})),Ze}function Ho(t,e){let r=Yc(),i=Xc++;return new Promise((s,o)=>{Nr[i]=s,Ht[i]=o,r.postMessage({type:"decode",id:i,bufferViewBytes:t,attributeIds:e},[t])})}async function qo(t,e,r,i){let s=t.bufferViews[i.bufferView],o=e[s.buffer],n=s.byteOffset??0,a=o.slice(n,n+s.byteLength),c={},l=Object.keys(i.attributes);for(let u=0;u<l.length;u++){let m=l[u],g=r.attributes[m];if(g===void 0)continue;let f=t.accessors[g];c[m]={dracoId:i.attributes[m],componentType:f.componentType}}let d=await Ho(a,c),h={indices:d.indices};for(let u=0;u<l.length;u++){let m=l[u];if(!d.attributes[m])continue;let g=Or[m];if(g){let f=d.attributes[m];h[g]=g==="colors"||g==="colors1"?Vr(f,t.accessors[r.attributes[m]].type==="VEC3"?3:4):f}else Ye(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return h}var Si;function Qc(){return Si||(Si=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),Si}async function Ko(t,e){let r=t.bufferViews;if(!r)return;let i=await Qc();await Promise.all(r.map(async s=>{let o=s.extensions?.EXT_meshopt_compression??s.extensions?.KHR_meshopt_compression;if(!o)return;let n=e[o.buffer],a=new Uint8Array(n,o.byteOffset??0,o.byteLength),c=await i.decodeGltfBufferAsync(o.count,o.byteStride,a,o.mode,o.filter??"NONE"),l=e.length;e.push(c.buffer),s.buffer=l,s.byteOffset=0,s.byteLength=o.count*o.byteStride,delete s.extensions?.EXT_meshopt_compression,delete s.extensions?.KHR_meshopt_compression}))}async function zr(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await Ko(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let i=new Map,s=[];for(let o=0;o<r.length;o++){let n=r[o].buffer;i.has(n)||(i.set(n,s.length),s.push(e[n]))}for(let o=0;o<r.length;o++)r[o].buffer=i.get(r[o].buffer);e.length=0;for(let o=0;o<s.length;o++)e.push(s[o])}var Ur=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!ir.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var Zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Jc={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},Gr={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function Wo(t){let e=Zc[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=Jc[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let i=t.componentType===5126,s=e===3?i?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${s}`}var Ii={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},el={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},jo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function Je(t,e,r,i=!1){let s=t.accessors[r];if(s.sparse)return tl(t,e,r);let o=t.bufferViews[s.bufferView],n=e[o.buffer],a=s.componentType,c=Ii[a],l=jo[s.type],d=(o.byteOffset??0)+(s.byteOffset??0),h=el[a],u=l*h,m=o.byteStride??u,g=s.count;if(m===u){let T=new c(n,d,g*l);return i?T.slice():T}let f=new c(n),w=d/h,x=m/h,y=new c(g*l),v=0;for(let T=0;T<g;T++){let C=w+T*x;for(let D=0;D<l;D++)y[v++]=f[C+D]}return y}function tl(t,e,r){let i=t.accessors[r],s=i.sparse,o=i.componentType,n=Ii[o],a=jo[i.type],c=i.count*a,l=new n(c);if(i.bufferView!==void 0){let f=t.bufferViews[i.bufferView],w=(f.byteOffset??0)+(i.byteOffset??0);l.set(new n(e[f.buffer],w,c))}let d=t.bufferViews[s.indices.bufferView],h=Ii[s.indices.componentType],u=new h(e[d.buffer],(d.byteOffset??0)+(s.indices.byteOffset??0),s.count),m=t.bufferViews[s.values.bufferView],g=new n(e[m.buffer],(m.byteOffset??0)+(s.values.byteOffset??0),s.count*a);if(a===3)for(let f=0;f<s.count;f++){let w=u[f]*3,x=f*3;l[w]=g[x],l[w+1]=g[x+1],l[w+2]=g[x+2]}else for(let f=0;f<s.count;f++){let w=u[f]*a,x=f*a;for(let y=0;y<a;y++)l[w+y]=g[x+y]}return l}var rl={translation:Lr,rotation:Vo,scale:Lr},il={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function Xo(t,e,r){t.animations&&t.animations.forEach((i,s)=>{let o=[];i.channels.forEach(a=>{let c=i.samplers[a.sampler],l=a.target,d=sl(l,c,t,e);d&&o.push(d)});let n=i.name||`anim_${s}`;r.animations[n]=new bo({label:n,tracks:o})})}function $o(t,e,r){let i=Je(t,e,r);if(i instanceof Float32Array)return i;let s=t.accessors[r],o=i,n=new Float32Array(o.length);if(s.normalized===!0){let a=Gr[s.componentType]??1;if(s.componentType===5120||s.componentType===5122)for(let c=0;c<o.length;c++){let l=o[c]*a;n[c]=l<-1?-1:l}else for(let c=0;c<o.length;c++)n[c]=o[c]*a}else n.set(o);return n}function sl(t,e,r,i){let s=$o(r,i,e.input),o=$o(r,i,e.output),n=`${t.node.toString()}.${il[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=s.length>0?o.length/s.length:1,l=a==="CUBICSPLINE"?c/3:c;return new Gt({label:n,times:s,values:o,interpolation:a,valueSize:l})}return new(rl[t.path]??Lr)({label:n,times:s,values:o,interpolation:a})}function Yo(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let s=r.perspective;return{fov:s.yfov*_r,near:s.znear,far:s.zfar,mode:0}}let i=r.orthographic;return{orthographicSize:i.xmag,near:i.znear,far:i.zfar,mode:1}})}var nr={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var Bt={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var Pi={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var Qo=class extends It{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new Br({});let e=[Pi,Bt,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[Pi,Bt];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(nr),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var Zo={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function et(t){let e=Object.entries(t),r=e.filter(([,s])=>s.kind==="colour");class i{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(o){this._material=o,this._data=o.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=Ue.shared.setValue([ut(c[0]),ut(c[1]),ut(c[2])]).toNumber()}}}for(let[s,o]of e){let n;switch(o.kind){case"lane":{let{field:a,lane:c}=o;n={get(){return this._data[a][c]},set(l){let d=this._data[a];d[c]!==Math.fround(l)&&(d[c]=l,this._material.update())}};break}case"scalar":{let{field:a}=o;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[s]},set(a){let c=Ue.shared.setValue(a);this._tints[s]=c.toNumber(),mt(this._colours[s],0,c),this._material.update()}};break;case"texture":{let{slot:a}=o;n={get(){return this._material.textures[a]}},o.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(i.prototype,s,n)}return i}function ft(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var Jo=et({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var en="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",tn="normalize(gl_FrontFacing ? vNormal : -vNormal)";function rn(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${en}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${en};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${tn}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${tn};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[Qe,Xs]:[Qe],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var sn=rn(!1),on=rn(!0);var Bi={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var nn={name:"iridescence",requires:[Qe],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var ol=`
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
`;function an(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${ol}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var ki=an({name:"pbrLighting",requires:[Qe],preLighting:{gpu:`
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
`}});var Hr={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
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
`}}};var cn={name:"sheen",requires:[Qe],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var ln={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var hn={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var dn={name:"transmission",requires:[hn],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var nl=et({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),al=et({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),cl=et({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),ll=et({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),hl=et({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),dl=et({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),Pe=class extends It{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:i,transmission:s,clearcoat:o,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),s&&(this._passBit=this._passBit&~W.MATERIAL_PASS_MASK|W.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??Ws,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(Zo)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(ln)),i&&(c.iridescence=i.texture??i.thicknessTexture,this._featureBits.push(nn)),s&&(c.transmission=s.texture,c.thickness=s.thicknessTexture,this._featureBits.push(dn)),o&&(c.clearcoat=o.texture,c.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(c.clearcoatNormal=o.normalTexture,this._featureBits.push(on)):this._featureBits.push(sn)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(cn)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(Qs)):this._featureBits.push(Ys)),this._deriveLayoutFromBits([Hr,Bt,...this._featureBits,...this.extraBits],c);let l=this.data;l.pbrParams[0]=t.metallic??0,l.pbrParams[1]=t.roughness??1,l.pbrParams[2]=t.occlusionStrength??1,l.pbrParams[3]=t.ior??1.5,l.normalScale=t.normalScale??1,l.transmissionVolume[2]=1e10;let d=l.attenuationColorIrid;if(mt(d,0,Ue.shared.setValue(16777215)),d[3]=1.3,e){let h=this.emissive=new Jo(this);h.color=e.color??16777215,h.strength=e.strength??1}if(r){let h=this.specular=new nl(this);h.color=r.color??16777215,h.factor=r.factor??1}if(i){let h=this.iridescence=new al(this);h.factor=i.factor??1,h.ior=i.ior??1.3,h.thicknessMaximum=i.thicknessMaximum??400,h.thicknessMinimum=i.thicknessMinimum??0}if(s){let h=this.transmission=new cl(this);h.factor=s.factor??1,h.thickness=s.thickness??0,h.attenuationDistance=s.attenuationDistance??1e10,h.attenuationColor=s.attenuationColor??16777215}if(o){let h=this.clearcoat=new ll(this);h.factor=o.factor??1,h.roughness=o.roughness??0,h.normalScale=o.normalScale??1}if(n){let h=this.sheen=new hl(this);h.color=n.color??16777215,h.roughness=n.roughness??0}if(a){let h=this.anisotropy=new dl(this);h.strength=a.strength??1,h.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,i=this._descriptorByEnvKey[r];if(i)return i;let s=[Hr,e],o=[Hr,e];return t.environment!==null&&(s.push(Bi),o.push(Bi)),s.push(ki),o.push(ki),s.push(Bt),o.push(Bt),s.push(...this._featureBits),o.push(...this._featureBits),s.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(s.push(nr),o.push(nr)),i=new Br({}),i.update({bitsGpu:s,bitsGl:o}),this._descriptorByEnvKey[r]=i,i}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:i,clearcoat:s,sheen:o,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&ft(t),specular:e&&ft(e),iridescence:r&&ft(r),transmission:i&&ft(i),clearcoat:s&&ft(s),sheen:o&&ft(o),anisotropy:n&&ft(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function ul(t){let e=t.pbrMetallicRoughness,r=t.extensions,i=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let s of i){let o=s?.extensions?.KHR_texture_transform;if(o)return o}}var qr=new Set;function Ce(t,e,r){if(!e)return;let i=e.texCoord??0;if(i!==0){let o=`binding:${t}:${i}`;qr.has(o)||(qr.add(o),oe(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${i}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let s=e.extensions?.KHR_texture_transform?.texCoord;if(s!==void 0&&s!==i){let o=`transform:${t}:${s}`;qr.has(o)||(qr.add(o),oe(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${i}, transform=${s}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function ml(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;Ce("baseColorTexture",r?.baseColorTexture,e),Ce("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),Ce("normalTexture",t.normalTexture,e),Ce("occlusionTexture",t.occlusionTexture,e),Ce("emissiveTexture",t.emissiveTexture,e),Ce("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),Ce("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),Ce("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),Ce("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),Ce("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),Ce("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),Ce("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),Ce("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),Ce("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),Ce("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function fl(t){let e=t.name??"<unnamed>";Ce("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function un(t){let[e,r]=t.offset??[0,0],[i,s]=t.scale??[1,1],o=t.rotation??0,n=Math.cos(o),a=Math.sin(o);return new vr(i*n,i*a,-s*a,s*n,e,r)}function mn(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function pt(t){return[ut(t[0]),ut(t[1]),ut(t[2])]}function pl(t,e){fl(t);let r={alphaMode:mn(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},i=t.pbrMetallicRoughness;i?.baseColorFactor!==void 0&&(r.baseColor=pt(i.baseColorFactor),r.alpha=i.baseColorFactor[3]),i?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[i.baseColorTexture.index]);let s=i?.baseColorTexture?.extensions?.KHR_texture_transform;return s&&(r.uvTransform=un(s)),new Qo(r)}function gl(t,e){ml(t);let r={alphaMode:mn(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let h={color:pt(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(h.texture=e.textures[t.emissiveTexture.index]),r.emissive=h}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let h=t.pbrMetallicRoughness;h.baseColorFactor!==void 0&&(r.baseColor=pt(h.baseColorFactor),r.alpha=h.baseColorFactor[3]),h.metallicFactor!==void 0&&(r.metallic=h.metallicFactor),h.roughnessFactor!==void 0&&(r.roughness=h.roughnessFactor),h.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[h.baseColorTexture.index]),h.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[h.metallicRoughnessTexture.index])}let i=ul(t);i&&(r.uvTransform=un(i));let s=t.extensions?.KHR_materials_transmission;if(s){let h={factor:s.transmissionFactor??0};s.transmissionTexture&&(h.texture=e.textures[s.transmissionTexture.index]);let u=t.extensions?.KHR_materials_volume;u&&(h.thickness=u.thicknessFactor??0,h.attenuationDistance=u.attenuationDistance??1/0,h.attenuationColor=pt(u.attenuationColor??[1,1,1]),u.thicknessTexture&&(h.thicknessTexture=e.textures[u.thicknessTexture.index])),r.transmission=h,((h.factor??0)>0||h.texture!==void 0)&&r.alphaMode!=="opaque"&&(oe(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let o=t.extensions?.KHR_materials_ior;o&&(r.ior=o.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let h={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},u=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.thicknessTexture=e.textures[m]),r.iridescence=h,u!==void 0&&m!==void 0&&u!==m&&oe(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let h={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(h.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(h.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(h.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(h.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=h}let c=t.extensions?.KHR_materials_sheen;if(c){let h={color:pt(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},u=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.roughnessTexture=e.textures[m]),r.sheen=h,u!==void 0&&m!==void 0&&u!==m&&oe(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=t.extensions?.KHR_materials_specular;if(l){let h={factor:l.specularFactor??1,color:pt(l.specularColorFactor??[1,1,1])},u=l.specularColorTexture?.index,m=l.specularTexture?.index;u!==void 0&&(h.colorTexture=e.textures[u]),m!==void 0&&(h.texture=e.textures[m]),r.specular=h,u!==void 0&&m!==void 0&&u!==m&&oe(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let d=t.extensions?.KHR_materials_anisotropy;if(d){let h={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0},u=d.anisotropyTexture?.index;u!==void 0&&(h.texture=e.textures[u]),r.anisotropy=h}return new Pe(r)}function _l(t,e){return t.extensions?.KHR_materials_unlit?pl(t,e):gl(t,e)}function fn(t,e){let r=t.materials??[];r.forEach((i,s)=>{let o=_l(i,e);o.label=i.name,e.materials[s]=o,i.name&&(e.material[i.name]=o)}),t.meshes?.some(i=>i.primitives.some(s=>s.material===void 0))&&(e.materials[r.length]=new Pe({metallic:1,roughness:1}))}var xl={directional:0,point:1,spot:2};function pn(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let i=r.spot?.outerConeAngle??Math.PI/4,s=r.spot?.innerConeAngle??0;return{name:r.name,color:pt(r.color??[1,1,1]),intensity:r.intensity,type:xl[r.type],range:r.range??0,coneAngle:i*_r,penumbra:i>0?Math.max(0,Math.min(1,1-s/i)):0}}))}var Kr=5126,yl={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function vl(t,e,r){let i={},s=r.extensions?.KHR_draco_mesh_compression;if(s)Object.assign(i,await qo(t,e,r,s));else{if(r.indices!==void 0){let a=Je(t,e,r.indices);i.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=Or[a];if(c){let l=r.attributes[a],d=Je(t,e,l),h=t.accessors?.[l];if((c==="colors"||c==="colors1")&&h){i[c]=Vr(d,h.type==="VEC3"?3:4);continue}i[c]=d}else Ye(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=bl(t,e,r.targets);a&&(i.morphTargets=a)}}let o=r.attributes.TEXCOORD_0;o!==void 0&&t.accessors&&(i.uvs=gn(i.uvs,t.accessors[o]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];i.positions=gn(i.positions,a);let{min:c,max:l}=a;if(c&&l){let d=a.normalized?Gr[a.componentType]:1;i.bounds3D=new pe(new J(c[0]*d,c[1]*d,c[2]*d),new J(l[0]*d,l[1]*d,l[2]*d))}else if(a.componentType!==Kr)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return i.topology=yl[r.mode??4],new ae(i)}function gn(t,e){return e.componentType===Kr||!ArrayBuffer.isView(t)?t:{buffer:new tr({data:e.type==="VEC3"?Us(t):t,usage:Ke.VERTEX|Ke.COPY_DST}),format:Wo(e)}}function bl(t,e,r){let i=[],s=0;for(let o=0;o<r.length;o++){let n=r[o].POSITION;if(n===void 0){oe(`[@pixi/3d] morph target ${o} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==Kr){oe(`[@pixi/3d] morph target ${o} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:Je(t,e,n,!0)},l=r[o].NORMAL;if(l!==void 0){let d=t.accessors?.[l];d&&d.componentType!==Kr?oe(`[@pixi/3d] morph target ${o} has non-float NORMAL deltas; morphing positions only.`):(c.normals=Je(t,e,l,!0),s++)}i.push(c)}if(s>0&&s<i.length){oe("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let o of i)o.normals=void 0}return i.length>0?i:void 0}async function _n(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(i,s)=>{let o=await Promise.all(i.primitives.map(a=>vl(t,e,a))),n=o[0]?.morphTargetCount??0;for(let a=1;a<o.length;a++)o[a].morphTargetCount!==n&&oe(`[@pixi/3d] mesh ${s} primitive ${a} has ${o[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[s]=o,i.name&&o.length>0&&(r.geometry[i.name]=o[0])}))}function xn(t,e){t.nodes&&(e.nodes=t.nodes.map((r,i)=>{let s=r.children??[],o={label:r.name||`node_${i}`,children:s};if(r.matrix&&r.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),wl(r.matrix,o.position,o.rotation,o.scale)):(r.translation&&(o.position=new Float32Array(r.translation)),r.scale&&(o.scale=new Float32Array(r.scale)),r.rotation&&(o.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(o.camera=r.camera),r.mesh!==void 0){o.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;o.materials=n.primitives.map(l=>l.material??a);let c=r.weights??n.weights;c&&(o.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(o.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(o.visible=!1)),r.skin!==void 0&&(o.skin=r.skin),o}))}function wl(t,e,r,i){let s=t,o=Math.sqrt(s[0]*s[0]+s[1]*s[1]+s[2]*s[2]),n=Math.sqrt(s[4]*s[4]+s[5]*s[5]+s[6]*s[6]),a=Math.sqrt(s[8]*s[8]+s[9]*s[9]+s[10]*s[10]);s[0]*(s[5]*s[10]-s[9]*s[6])-s[4]*(s[1]*s[10]-s[9]*s[2])+s[8]*(s[1]*s[6]-s[5]*s[2])<0&&(o=-o),e[0]=s[12],e[1]=s[13],e[2]=s[14];let c=1/o,l=1/n,d=1/a,h=s[0]*c,u=s[1]*c,m=s[2]*c,g=s[4]*l,f=s[5]*l,w=s[6]*l,x=s[8]*d,y=s[9]*d,v=s[10]*d,T=h+f+v;if(T>0){let C=.5/Math.sqrt(T+1);r[3]=.25/C,r[0]=(w-y)*C,r[1]=(x-m)*C,r[2]=(u-g)*C}else if(h>f&&h>v){let C=2*Math.sqrt(1+h-f-v);r[3]=(w-y)/C,r[0]=.25*C,r[1]=(g+u)/C,r[2]=(x+m)/C}else if(f>v){let C=2*Math.sqrt(1+f-h-v);r[3]=(x-m)/C,r[0]=(g+u)/C,r[1]=.25*C,r[2]=(y+w)/C}else{let C=2*Math.sqrt(1+v-h-f);r[3]=(u-g)/C,r[0]=(x+m)/C,r[1]=(y+w)/C,r[2]=.25*C}i[0]=o,i[1]=n,i[2]=a}function yn(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var gt=new ne,Tl=new ne,Cl=new ne,ar=new J,cr=new ht,Mi=new J,Dl=new J(1,1,1),Sl=1e-6;function bn(t,e,r){if(!t.skins){r.skins=[];return}let i=Pl(t.nodes),s=new Map,o=[],n=[],a=t.skins.map(d=>({skinRaw:d,parentNode:Bl(d.joints,i),nodes:[]})),c=d=>{if(d.nodes=Ml(d.skinRaw.joints,d.parentNode,i),!!r.nodes)for(let h of d.nodes){if(wn(t.nodes,h,s))continue;let u=r.nodes[h];u&&(u.isJoint=!0)}};a.forEach(c);let l=!0;for(;l;){l=!1;for(let d of a){let h=kl(d.parentNode,i,t.nodes,r.nodes);h!==d.parentNode&&(d.parentNode=h,c(d),l=!0)}}for(let{skinRaw:d,parentNode:h,nodes:u}of a){let m=Je(t,e,d.inverseBindMatrices),g=d.joints,f=new Map;u.forEach((D,F)=>f.set(D,F));let w=u.length,x=new Int16Array(w),y=new Int32Array(w);for(let D=0;D<w;D++){let F=u[D],A=i[F];y[D]=F;let _=f.get(A);x[D]=_!==void 0?_:-1}let v=new Int16Array(g.length);for(let D=0;D<g.length;D++)v[D]=f.get(g[D]);let T=u.map(D=>t.nodes?.[D]?.name||`node_${D}`),C=o.findIndex(D=>vn(D.skeletonNodes,y)&&vn(D.inverseBindMatrices,m));if(C!==-1){n.push(C);continue}n.push(o.length),o.push({name:d.name,inverseBindMatrices:m,skeletonParent:x,skeletonNodes:y,skeletonJoints:v,skeletonLabels:T,parentNode:h,bindShapeMatrix:Il(g[0],h,i,r.nodes,m)})}if(r.skins=o,r.nodes)for(let d of r.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function Il(t,e,r,i,s){if(t===void 0||!i)return;gt.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let l=i[c];l&&(l.position?ar.fromArray(l.position):ar.set(0,0,0),l.rotation?cr.fromArray(l.rotation):cr.set(0,0,0,1),gt.premultiply(Tl.compose(ar,cr,l.scale?Mi.fromArray(l.scale):Dl)))}gt.multiply(Cl.fromArray(s));let o=gt.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(o[c]-(c%5===0?1:0))<Sl;if(n)return;let a=gt.determinant();if(!(a===0||!Number.isFinite(a)))return gt.decompose(ar,cr,Mi),gt.compose(ar,cr,Mi),new Float32Array(gt.elements)}function vn(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function Pl(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,i)=>{r.children?.forEach(s=>{e[s]=i})}),e}function wn(t,e,r){let i=r.get(e);if(i!==void 0)return i;r.set(e,!1);let s=t?.[e],o=s?.mesh!==void 0;if(!o&&s?.children){for(let n of s.children)if(wn(t,n,r)){o=!0;break}}return r.set(e,o),o}function Bl(t,e){let r=new Set(t),i;for(let s of t){let o=e[s];if(r.has(o))continue;let n=[];for(let a=o;a!==-1;a=e[a])n.push(a);if(i=i?i.filter(a=>n.includes(a)):n,!i.length)return-1}return i?.[0]??-1}function kl(t,e,r,i){let s=t;for(let o=t;o!==-1;o=e[o]){let n=r?.[o];(n?.mesh!==void 0&&n.skin!==void 0||i?.[o]?.isJoint)&&(s=e[o])}return s}function Ml(t,e,r){let i=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!i.has(a);)i.add(a),a=r[a]}let s=new Map,o=n=>{if(s.has(n))return s.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return s.set(n,a),a};return Array.from(i).sort((n,a)=>o(n)-o(a))}var Rl={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Cn(t,e,r){t.textures&&t.textures.forEach((i,s)=>{let o=e[i.source],n={...Rl,...t.samplers?.[i.sampler]},a=o.source.style;a.addressModeU=Tn(n.wrapS),a.addressModeV=Tn(n.wrapT),a.magFilter=Al(n.magFilter),a.minFilter=Fl(n.minFilter),o.source.autoGenerateMipmaps=!(o.source instanceof Pr)&&El(n.minFilter),r.textures[s]=o,i.name&&(r.texture[i.name]=o)})}function Tn(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function Al(t){return t===9728?"nearest":"linear"}function Fl(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function El(t){return t!==9728&&t!==9729}async function Wr(t,e=[],r=[]){let i={};xn(t,i),yn(t,i),pn(t,i),Yo(t,i);let s=new Ur(i);return Xo(t,e,s),bn(t,e,i),Cn(t,r,s),await _n(t,e,s),fn(t,s),s}function Dn(t){let e=new DataView(t),r=e.getUint32(0,!0),i=e.getUint32(4,!0),s=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(i<2)throw new Error(`Unsupported GLB version: ${i}`);let o,n=[],a=12;for(;a<s;){let c=e.getUint32(a,!0),l=e.getUint32(a+4,!0);if(a+=8,l===1313821514){let d=new TextDecoder().decode(new Uint8Array(t,a,c));o=JSON.parse(d)}else if(l===5130562){let d=t.slice(a,a+c);n.push(d)}a+=c}if(!o)throw new Error("GLB file contains no JSON chunk");return{json:o,buffers:n}}var Sn;br.register({clear:()=>{Sn=void 0}});async function jr(t,e,r,i){let s=t.images??[],o=[],n=[],a=Array.from(await Ol(t,i),async([l,d])=>{let h=s[l];if(h.uri){let u=h.uri.startsWith("data:")?h.uri:e+h.uri;o.push(u),n[l]=await i.load({src:u,parser:d})}else if(h.bufferView!==void 0){let u=await Vl(h.bufferView,h.mimeType,t,await r);o.push(u);try{n[l]=await i.load({src:u,parser:d})}finally{URL.revokeObjectURL(u)}}}),c=(await Promise.allSettled([...a,r])).find(l=>l.status==="rejected");if(c)throw await i.unload(o),c.reason;return{textures:n,urls:o}}var Ll=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function Ol(t,e){let r=new Map,i=t.textures??[],s={KHR_texture_basisu:e.parsers.some(o=>o.id==="ktx2"),EXT_texture_avif:i.some(o=>o.extensions?.EXT_texture_avif)&&await(Sn??=ks.test()),EXT_texture_webp:!0};return i.forEach((o,n)=>{let a=o.extensions??{},c=Ll.find(({name:l})=>s[l]&&a[l]);if(c)o.source=a[c.name].source,r.set(o.source,c.parser);else if(o.source!==void 0)r.set(o.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function Vl(t,e,r,i){let s=r.bufferViews[t],o=i[s.buffer],n=new Blob([new Uint8Array(o,s.byteOffset||0,s.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var In={extension:{type:ze.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return Ir(t,"model/gltf-binary")||lt(t,".glb")},async load(t,e,r){let i=await(await fetch(t)).arrayBuffer(),s=t.substring(0,t.lastIndexOf("/")+1),{json:o,buffers:n}=Dn(i);Nl(o.buffers??[],n),await zr(o,n);let a=await jr(o,s,n,r),c=await Wr(o,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let i of t.materials)i.destroy();await r.unload(t._imageUrls),t.destroy()}};function Nl(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||oe(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var Pn={extension:{type:ze.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return Ir(t,"model/gltf+json")||lt(t,".gltf")},async load(t,e,r){let i=await(await fetch(t)).json(),s=t.substring(0,t.lastIndexOf("/")+1),o=(i.buffers||[]).map(async l=>{if(l.uri){if(l.uri.startsWith("data:"))return await(await fetch(l.uri)).arrayBuffer();let d=s+l.uri;return await(await fetch(d)).arrayBuffer()}if(l.extensions?.EXT_meshopt_compression?.fallback===!0||l.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(o).then(async l=>(await zr(i,l),l)),a=await jr(i,s,n,r),c=await Wr(i,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let i of t.materials)i.destroy();await r.unload(t._imageUrls),t.destroy()}};var kn=new Float32Array(1),zl=new Uint32Array(kn.buffer);function Ri(t,e){if(!(t>0))return 0;kn[0]=Math.min(t,ro);let r=zl[0],i=(r>>>23&255)-112;if(i<=0)return 0;let s=23-e;return(i<<e|r>>>s&(1<<e)-1)+(r>>>s-1&1)}function Ul(t,e,r,i){switch(t){case 0:i[0]=1,i[1]=-r,i[2]=-e;break;case 1:i[0]=-1,i[1]=-r,i[2]=e;break;case 2:i[0]=e,i[1]=1,i[2]=r;break;case 3:i[0]=e,i[1]=-1,i[2]=-r;break;case 4:i[0]=e,i[1]=-r,i[2]=1;break;default:i[0]=-e,i[1]=-r,i[2]=-1}}function Gl(t,e){let r=e>>1;for(let i=0;i<r;i++)for(let s=0;s<r;s++){let o=(i*2*e+s*2)*3,n=o+e*3,a=(i*r+s)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[o+c]+t[o+3+c]+t[n+c]+t[n+3+c])}}function Bn(t,e){let r=new Uint32Array(e);for(let i=0;i<e;i++)r[i]=(Ri(t[i*3],6)|Ri(t[i*3+1],6)<<11|Ri(t[i*3+2],5)<<22)>>>0;return r}function Mn(t,e,r){let{width:i,height:s,data:o}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let f=0;f<6;f++){for(let x=0;x<e;x++){let y=(x+.5)/e*2-1;for(let v=0;v<e;v++){let T=(v+.5)/e*2-1;Ul(f,T,y,n);let C=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),D=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*i-.5,F=(.5-Math.asin(n[1]/C)/Math.PI)*s-.5,A=Math.floor(D),_=Math.max(0,Math.floor(F)),S=D-A,M=Math.min(1,Math.max(0,F-_)),E=(A%i+i)%i,L=(E+1)%i,Y=Math.min(_,s-1)*i,be=Math.min(_+1,s-1)*i,z=(x*e+v)*3;for(let V=0;V<3;V++){let ge=o[(Y+E)*3+V]*(1-S)+o[(Y+L)*3+V]*S,Se=o[(be+E)*3+V]*(1-S)+o[(be+L)*3+V]*S;a[z+V]=ge*(1-M)+Se*M}}}let w=[Bn(a,e*e)];for(let x=e;x>1;x>>=1)Gl(a,x),w.push(Bn(a,(x>>1)**2));c.push(new Pr({resource:w,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[l,d,h,u,m,g]=c;return Xe.from({faces:{right:l,left:d,top:h,bottom:u,front:m,back:g},label:r,mipLevelCount:l.mipLevelCount})}var Hl=new TextDecoder("latin1");function Rn(t){let e=new Uint8Array(t),r=0,i=()=>{let h=r;for(;r<e.length&&e[r]!==10;)r++;let u=Hl.decode(e.subarray(h,r));return r++,u};for(let h=i();h!=="";h=i())if(h.startsWith("FORMAT=")&&h!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${h.slice(7)}"; only 32-bit_rle_rgbe is read.`);let s=/^-Y (\d+) \+X (\d+)$/.exec(i().trim());if(!s)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let o=Number(s[1]),n=Number(s[2]),a=new Float32Array(n*o*3),c=new Uint8Array(n*4),l=n>=8&&n<32768,d=new Float64Array(256);for(let h=1;h<256;h++)d[h]=2**(h-136);for(let h=0;h<o;h++){if(l&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let g=0;for(;g<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let f=e[r++];if(f>128){f-=128;let w=e[r++];for(let x=0;x<f;x++)c[g++*4+m]=w}else for(let w=0;w<f;w++)c[g++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let u=h*n*3;for(let m=0;m<n;m++){let g=d[c[m*4+3]];a[u]=(c[m*4]+.5)*g,a[u+1]=(c[m*4+1]+.5)*g,a[u+2]=(c[m*4+2]+.5)*g,u+=3}}return{width:n,height:o,data:a}}function ql(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var An={extension:{type:ze.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return lt(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let i=Rn(await r.arrayBuffer()),s=e?.data?.faceSize??ql(i.width);return Mn(i,s,Dr.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var Fn=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:i}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=i.stride,this.offset=e*i.stride,this.fields=i.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let i=this._baseIndex+t;this._store.markDirtyRange(i,i+e-1)}destroy(){this._store=null}};var En=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,i=r.items;if(!(t>=0&&e>=0&&t+e<=i.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${i.length} slots).`);if(e===0)return;let s=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(s,s+e-1),r.storeBuffer.writesSpheres)for(let o=t,n=t+e;o<n;o++)r._writeSlotSphere(o)}destroy(){this._batch=null}};var Ln=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var On=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var $r=0;function Vn(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,i=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,i}var Kl={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},Nn=0,zn=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++Nn;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)zt.prototype.unload.call(r);else Vn(t),$r++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new Ln;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let i=0;i<r.length;i++)this._capture(r[i],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)ir.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let i=t.captures,s=e.buffers;for(let n=0;n<s.length;n++){let a=this._capture(s[n],e,!0);a&&i.push(a)}if(!r)return;let o=r._textures;for(let n=0;n<o.length;n++){if(ir.has(o[n]))continue;let a=this._capture(o[n].source,null,!0);a&&i.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,i=!1;for(let o=this.bodyCount;o<this.count&&!i;o++){let n=this.commands[o];i=n!==t&&n.geometry===r&&n.captures.length>0}let s=i||r._captureTick===this.captureTick;for(let o=0;o<e.length;o++){let n=e[o];if(--n.tailOwners>0||n.generation===this.captureTick){if(!s&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==$r&&(t._lastTextureDirtyId=$r,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof Mr)return;let i=r?-1:this.captureTick,s=this._captures.get(t);return s===void 0?(s=new On(t,i,e),this._captures.set(t,s),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&s.generation!==i&&(s.generation=i,s.geometries&&(s.geometries.length=0)),e&&s.geometries&&!s.geometries.includes(e)&&s.geometries.push(e)),r&&s.tailOwners++,s}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),Vn(t)&&$r++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++Nn,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let i=e.drawCalls,{bindGroup:s}=r,o=Kl;for(let n=0;n<this.count;n++){let a=n*5,c=i[a+1];if(c===0||i[a]===0)continue;let l=this.commands[n];l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=s,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),o.geometry=l.geometry,o.shader=l.shader,o.state=l.state,o.topology=l.topology,o.size=i[a],o.instanceCount=c,o.start=i[a+2],o.baseVertex=i[a+3],o.firstInstance=i[a+4],t.draw(o)}o.geometry=null,o.shader=null,o.state=null}replay(t,e,r,i,s=0,o=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=i;for(let c=s;c<o;c++){let l=this.commands[c];if(l.dead){l.leftOut=!0;continue}l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=a,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),t.drawIndirect({geometry:l.geometry,shader:l.shader,state:l.state,topology:l.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var Wl=/^[A-Za-z][A-Za-z0-9_]*$/,Un=["vec4<f32>","vec4<u32>","vec4<i32>"];function Gn(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!Wl.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!Un.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${Un.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let i=$s(r),s=new Uint32Array(i.size/4),o=new Float32Array(s.buffer),n={};for(let a of i.elements){let c=a.offset/4,{type:l,value:d}=t[a.name],h=l==="vec4<f32>"?o:s;n[a.name]=c;for(let u=0;u<4;u++)h[c+u]=d[u]}return{struct:r,offsets:n,stride:s.length,defaults:s,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var jl=()=>{},Hn=class extends io{layout;constructor(t,e,r){let i=Gn(t),s=e+r;super({stride:i.stride,initialSize:s,indexKey:"_instanceStoreIndex",copier:jl}),this.layout=i,this.allocateBlock({_instanceStoreIndex:-1},s);let{defaults:o,stride:n}=i,a=this.u32Data;for(let c=e;c<s;c++)a.set(o,c*n)}};var qn=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let i=this.count++;i>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[i]=e,this._sortKeys[i]=r,this._uidToLocal.set(t,i),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],i=--this.count;if(e!==i){let s=this.renderableIndices[i],o=this._sortKeys[i],n=this._getUidAtLocal(i);this.renderableIndices[e]=s,this._sortKeys[e]=o,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let i=this.renderableIndices[r];this._setChange(i,1),this._markPending(t,i)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let i=this.items,s=this._sortKeys,o=this.renderableIndices;for(let n=0;n<e;n++)s[n]=t(i[o[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,i=this.renderableIndices,s=this.indices,o=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];s[n]=i[a],o[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,i=this.indices,s=this._sortedKeys;for(let a=0;a<e;a++)s[a]=t(r[i[a]]);let o=e*32,n=0;for(let a=1;a<e;a++){let c=s[a];if(s[a-1]<=c)continue;let l=i[a],d=a-1;do s[d+1]=s[d],i[d+1]=i[d],d--;while(d>=0&&s[d]>c);if(s[d+1]=c,i[d+1]=l,n+=a-1-d,n>o)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let i=this._changes,s=this._localIndices,o=0;for(let g=0;g<this._pendingCount;g++){let f=this._uidToLocal.get(this._pending[g]);if(f===void 0)continue;let w=r[f];(i[w]&2)!==0&&(i[w]&=-3,s[o++]=f)}o>1&&s.subarray(0,o).sort((g,f)=>e[g]-e[f]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,d=this._mergeKeys,h=0,u=0,m=0;for(;;){for(;h<c&&(i[n[h]]&1)!==0;)h++;if(h<c&&(u===o||a[h]<=e[s[u]]))l[m]=n[h],d[m++]=a[h++];else if(u<o){let g=s[u++];l[m]=r[g],d[m++]=e[g]}else break}return m!==t?!1:(this.indices=l,this._mergeIndices=n,this._sortedKeys=d,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,i=r[t];return(i&e)!==0?!1:(r[t]=i|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var Ai=new Uint32Array(0),Fi=new Uint32Array(0),Xr=-1,Kn=-2,Ei=64,$l=60;function Wn(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var jn=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new zn;drawData=new no;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new qn(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new ao(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<$l))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,i=this.records,s=this.view.count,o=e+Ei;this._memberCounts.length<o&&(this._memberCounts=new Uint32Array(o*2),this._left=new Uint8Array(o*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(Xr);for(let c=0;c<e;c++){let l=r[c*5+4],d=c+1<e?r[(c+1)*5+4]:s;n[c]=d-l;for(let h=l;h<d;h++){let u=i[h];u>=a.length&&(a=this._growRows(u+1)),a[u]=c}}this._recordCount=s,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(Xr);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=Xr,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let i=this.commandList;return r>=i.bodyCount?i.releaseTail(i.commands[r]):++this._deadCount*2>i.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,i=this._joining,s=this._rowCommand,o=this._firstEdited,n=0;for(let _=0;_<this._joiningCount;_++){let S=e[i[_]];if(!S||(S._lastRenderPass&r)===0)continue;let M=S._storeIndex;if(M>=s.length&&(s=this._growRows(M+1)),s[M]!==Xr)continue;let E=S._passCache[r];if(!E)return!1;let L=this._find(S,E);if(L<0&&(L=this._record(S,E),L<0))return!1;this._memberCounts[L]++===0&&L<this.commandList.bodyCount&&this._deadCount--,s[M]=Kn-L,i[n++]=M,L<o&&(o=L)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,l=this._memberCounts,d=a.count;for(;a.count>c&&l[a.count-1]===0;)a.count--;let h=a.count;if(o===1/0)return!0;o>h&&(o=h);let u=t.count;Ai.length<u&&(Ai=new Uint32Array(Math.ceil(u*1.5))),Fi.length<h&&(Fi=new Uint32Array(h*2));let m=Ai,g=Fi,f=this.records,w=this._recordCount,x=a.commands,y=this.drawData.drawCalls,v=this._left,T=y[o*5+4],C=T,D=!1;for(let _=o;_<h;_++){let S=x[_],M=l[_],E=y[_*5+4],L=_+1<d?y[(_+1)*5+4]:w;if(y[_*5+4]=C,y[_*5+1]=M,v[_]===0)for(let Y=E;Y<L;Y++)m[C++]=f[Y];else{v[_]=0;for(let Y=E;Y<L;Y++){let be=f[Y];s[be]>=0&&(m[C++]=be)}}g[_]=C,C=y[_*5+4]+M,S.leftOut&&M>0&&_<c&&(D=!0,S.leftOut=!1),S.dead=M===0}if(C!==u)return!1;for(let _=0;_<n;_++){let S=i[_],M=Kn-s[S];s[S]=M,m[g[M]++]=S}let F=m.subarray(T,u),A=this.glData;if(A.indexStaging){let _=A.indexTexture;_.ensureCapacity(u),f.length<_.data.length&&(A.indexStaging=new Uint32Array(_.data.length),A.indexStaging.set(f.subarray(0,T))),A.indexStaging.set(F,T),A.lastVisibilityDirtyId=-1}else{if(u>T){let _=this.gpuData.instanceBuffer,S=_.ensureSize(u);S!==f&&S.set(f.subarray(0,T)),S.set(F,T),_.upload(u,S!==f?0:T)}D&&this.gpuData.bundleDirtyId++}return this._recordCount=u,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,i=r.length-1,s=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let o=Wn(e.batchKey,s)&i;;o=o+1&i){let n=r[o];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+Ei)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,i=this.commandList.commands[t],s=Wn(i.batchKey,i.textureSetId)&r;for(;e[s]!==0;)s=s+1&r;e[s]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let i=this.commandList,s=i.commands[t];if(r.batchKey!==s.batchKey||t>=i.bodyCount&&this._memberCounts[t]===0)return!1;let o=e.geometry._geometryAtlasAllocation;if(s.geometry!==(o?o.atlas.geometry:e.geometry))return!1;if(o){let a=this.drawData.drawCalls;if(a[t*5]!==o.indexCount||a[t*5+2]!==o.firstIndex)return!1}let n=s.batchBindGroup;return n?s.merged?s.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,i=r.commands,s=r.bodyCount;for(;s<r.count&&this._memberCounts[s]>0;)s++;if(s===r.count){if(s-r.bodyCount===Ei)return-1;r.next(),this._memberCounts[s]=0,this.drawData.ensureCapacity(s+1)[s*5+4]=this._recordCount}let o=this.glData.indexStaging!==null,n=i[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:t.geometry,d=i[s];r.captureTail(d,l,n?a:null),d.geometry=l,d.shader=e.shader,d.globalBindGroup=i[0].globalBindGroup,d.batchBindGroup=n?o?a._getMergedBindGroup():a._getBindGroup():void 0,d.state=Es(e.batchKey,e.state),d.topology=e.topology,d.batchKey=e.batchKey,d.textureSetId=n?a._textureSetId:0,d.merged=n&&o,d.dead=!1,d.leftOut=!1;let h=this.drawData.drawCalls;return h[s*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,h[s*5+2]=c?c.firstIndex:0,h[s*5+3]=c&&!o?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(s),this._quietFrames=0,s}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var Xl=new Float32Array(4),$n=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new ye,e=this._batch.storeBuffer,r=e.boundingSpheres,i=this._storeIndex*4;if(!e.writesSpheres||r===null){let s=this.geometry;if(s===void 0)return t.makeEmpty();r=Xl,i=0,so(r,0,e.data,this._storeIndex*24,s,0)}return t.center.set(r[i],r[i+1],r[i+2]),t.radius=r[i+3],t}destroy(){this._batch=null}};var Yl=0,Xn=new ne,Ql={worldTransform:Xn,_worldVisible:1},Yr=class{uid=++Yl;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??Ql,this.storeBuffer=new oo;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,i={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(i,r);let s=[],o=new Uint32Array(r);for(let n=0;n<r;n++)s.push(new $n(n,this._baseIndex+n,this)),o[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=s,this._dirtyIndices=o,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new Hn(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(Xn)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,i=t.elements64,s=e*12;r[s]=i[0],r[s+1]=i[1],r[s+2]=i[2],r[s+3]=i[3],r[s+4]=i[4],r[s+5]=i[5],r[s+6]=i[6],r[s+7]=i[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,i=this.storeBuffer.fl64Data,s=e.elements64,o=r*12;i[o]=s[0],i[o+1]=s[1],i[o+2]=s[2],i[o+3]=s[3],i[o+4]=s[4],i[o+5]=s[5],i[o+6]=s[6],i[o+7]=s[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let i=this._baseIndex+t;e.writeBoundingSphere(i,e.data,i*24,r,0)}get matrices(){return this._matrices??=new En(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new Fn(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,i,s,o){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let u=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${u}`)}let{layout:c}=n,l=this._baseIndex+t,d=l*c.stride+a,h=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;h[d]=r,h[d+1]=i,h[d+2]=s,h[d+3]=o,n.markDirty(l)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let i=this._baseIndex+t;this.storeBuffer.u32Data[i*24+17]=e._materialIndex,this.storeBuffer.markDirty(i)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],i=e?1:0;r._worldVisible!==i&&(r._worldVisible=i,this.storeBuffer.writeVisibility(this._baseIndex+t,i),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],i=r._lastRenderPass,s=e&~i,o=i&~e,n=o;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=s;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new jn({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,s|o&&(this._editsPending=!0),s&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let i=0;i<r.length;i++){let s=r[i];if(s===null)continue;let o=s._storeIndex,n=s.geometry;o<0||n===void 0||t.writeBoundingSphere(o,e,o*24,n,s._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var Yn=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(vi(e*12))}get buffer(){return this._buffer??=new Mr({data:this.data,usage:Ke.STORAGE|Ke.COPY_DST|Ke.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new Is({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=bi(this.data.length);return this._textureSource=new vs({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new ie({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&js(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=vi(r);let i=new Float32Array(r);if(i.set(this.data),this.data=i,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:s,height:o}=bi(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==s||this._textureSource.height!==o)&&this._textureSource.resize(s,o),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var Qn=.01,Zn=t=>t>0?t*t:0,Jn=t=>{let e=t>Qn?t:Qn,r=e*e;return r*r},ea=(t,e,r)=>{let i=-r[8],s=-r[9],o=-r[10],n=1/Math.sqrt(i*i+s*s+o*o);t[e+8]=i*n,t[e+9]=s*n,t[e+10]=o*n},Zl=(t,e,r)=>{let i=t.worldTransform.elements;if(e[r]=i[12],e[r+1]=i[13],e[r+2]=i[14],mt(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,ea(e,r,i);else if(t.type==="point"){e[r+3]=1;let s=t;e[r+7]=Zn(s.range),e[r+15]=Jn(s.radius)}else if(t.type==="spot"){e[r+3]=2;let s=t;e[r+7]=Zn(s.range),e[r+15]=Jn(s.radius),ea(e,r,i);let o=s.coneAngle*xr;e[r+11]=Math.cos(o),e[r+12]=Math.cos(o*(1-s.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=uo(t)},ta=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Zl(t,this.data,this._count*16),this._count++}};var ra={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function ia(t,e,r){let i,s=1/0;if(r.type===$e.WEBGPU){let n=r.gpu.device.limits;i=n.maxColorAttachments,s=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;i=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>i)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${i}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let o=0;for(let n=0;n<e.length;n++){let a=ra[e[n].format];a&&(o=Math.ceil(o/a[1])*a[1]+a[0])}if(o>s){let n=e.map((a,c)=>{let{label:l,format:d}=a;return`${l??`attachment ${c}`} (${d}, ${ra[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${o} bytes per pixel for its colour textures, over WebGPU's limit of ${s}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var sa=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var oa=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new Ss(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var Qr="depth24plus-stencil8",Jl=new Vt,eh={target:null,flipY:!1,frame:null},Li={},Oi=[{texture:ie.EMPTY.source}],Vi={texture:ie.EMPTY.source},Zr={target:null,viewport:new Vt,colorSource:null,depthSource:null};function Ni(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var na=class{_resources=[];_passes=[];_builder;_renderTargetCache=new oa;_defaultCacheKey={colors:[{texture:ie.EMPTY.source}],depth:{texture:ie.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&or(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:ct.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){Ls(r);let i=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:i}),r.clearValue&&(this._clearValueById[i._id]=r.clearValue)}}this._builder=new sa(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&Os(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},i={width:0,height:0,format:Qr,label:"cameraTargetDepth"},s=o=>{let{frame:n,source:a}=t.renderTexture;return o.width=Math.max(1,Math.round(n.width*a.resolution)),o.height=Math.max(1,Math.round(n.height*a.resolution)),o};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,s(r))),depth:this._createTransient("depth",()=>(i.antialias=t.renderTexture.source.antialias,s(i))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,i=this._resources[(r?.color??this.sceneColor)._id],s=this._resources[(r?.depth??this.sceneDepth)._id],o=this._liveSource(i,e),n=this._liveSource(s,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==o||a.depthSource!==n){o&&(Oi[0].texture=o),n&&(Vi.texture=n),Li.colors=o?Oi:void 0,Li.depth=n?Vi:void 0;let l=this._renderTargetCache.get(Li);Oi[0].texture=ie.EMPTY.source,Vi.texture=ie.EMPTY.source,a===null?(a={target:l,viewport:new Vt,colorSource:o,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=l,a.colorSource=o,a.depthSource=n)}let c=(i.kind==="transient"?i.texture:null)??(s.kind==="transient"?s.texture:null);return c?Ni(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let i=Tr.getOptimalSize(t,e);r.x=t/i.width,r.y=e/i.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,i){let s=r.defaultTarget.colorTexture.source.resolution,o=t.width??r.viewport.width/s,n=t.height??r.viewport.height/s;return i.width=Math.max(1,Math.round(o*e)),i.height=Math.max(1,Math.round(n*e)),i}_describe(t,e){let r=t==="depth",i=e.scaleMode??(r?"nearest":void 0),s={width:0,height:0,format:Qr,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return i&&(s.scaleMode=i),e.antialias&&(s.antialias=!0),o=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,o,s),s.format=e.format??(r?Qr:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),s}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let i=0;i<this._passes.length;i++){let s=this._passes[i];s.dependsOn.length=0,s.isAnchored=s.record.hasSideEffect,s.attachments=null,s.colorHandles.length=0,s.depthHandle=null,s.sampleAccesses.length=0,s.lastSampleSourceUids.length=0,s.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let i=0;i<this._passes.length;i++){let s=this._passes[i],o=s.record.accesses,n=!1,a=!1;for(let l=0;l<o.length;l++){let d=o[l],h=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let u=t[h]??(t[h]=[]),m=u[u.length-1];m&&m!==s&&!s.dependsOn.includes(m)&&s.dependsOn.push(m),u.push(s),(this._resources[h].kind==="imported"||this._cameraTargetColors.has(h))&&(s.isAnchored=!0)}else{for(let m=0;m<o.length;m++){let g=o[m];if(m!==l&&(g.mode==="write_attachment"||g.mode==="produce")&&g.handle._id===h)throw new Error(`RenderGraph.compile: pass "${s.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${h}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let u=t[h];if(u)for(let m=0;m<u.length;m++){let g=u[m];g!==s&&!s.dependsOn.includes(g)&&s.dependsOn.push(g)}d.mode==="sample"&&(s.sampleAccesses.push(d),s.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[h].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?s.colorHandles.push(d.handle):s.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,s.depthHandle=d.handle,a=!0;else continue;this._resources[h].kind==="transient"&&(e[h]??=s)}if(!n)continue;let c={};if(s.colorHandles.length>0){let l=[];for(let d=0;d<s.colorHandles.length;d++)l.push({texture:ie.EMPTY.source});c.colors=l}s.depthHandle!==null&&(c.depth={texture:ie.EMPTY.source},a&&(c.depthReadOnly=!0)),s.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let i=0;i<this._passes.length;i++){let s=this._passes[i];for(let o=0;o<s.sampleAccesses.length;o++){let n=s.sampleAccesses[o],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${s.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let g=this._passes[m];(g.pass.condition?.(t)??!0)&&(g.candidateTick=e,r.push(g))}if(r.length===0)return;let i=this._resolveStack;i.length=0;for(let m=0;m<r.length;m++){let g=r[m];g.isAnchored&&(g.neededTick=e,i.push(g))}for(;i.length>0;){let m=i.pop().dependsOn;for(let g=0;g<m.length;g++){let f=m[g];f.candidateTick!==e||f.neededTick===e||(f.neededTick=e,i.push(f))}}for(let m=0;m<this._passes.length;m++){let g=this._passes[m];g.neededTick===e&&this._activePasses.push(g)}let s=this._activePasses.length;for(;this._acquireAt.length<s;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<s;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let o=this._resources.length;this._firstUseByResId.length<o&&(this._firstUseByResId=new Int32Array(o),this._lastUseByResId=new Int32Array(o),this._firstWriterByResId=new Int32Array(o),this._lastWriterByResId=new Int32Array(o),this._lastWrittenHandleByResId.length=o,this._depthResolvedAtByResId=new Int32Array(o));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,d=this._lastWrittenHandleByResId,h=this._depthResolvedAtByResId;n.fill(-1,0,o),a.fill(-1,0,o),c.fill(-1,0,o),l.fill(-1,0,o),h.fill(-1,0,o);for(let m=0;m<s;m++){let g=this._activePasses[m].record.accesses;for(let f=0;f<g.length;f++){let w=g[f],x=w.handle._id,y=this._resources[x];if(y.kind==="transient"&&(n[x]===-1&&(n[x]=m),a[x]=m),w.mode==="write_attachment"||w.mode==="produce")c[x]===-1&&(c[x]=m),l[x]=m,y.type==="color"&&(d[x]=w.handle);else if(w.mode==="sample"&&w.handle._kind==="depth"&&y.kind==="transient"&&l[x]!==-1&&y.describe(t).antialias){let v=l[x],T=this._depthResolveByResId[x]._id;h[x]!==v&&(h[x]=v,this._activePasses[v].depthResolves.push(w.handle),n[T]===-1&&(n[T]=v)),a[T]=m}else w.mode==="sample"&&w.handle._kind==="color"&&y.kind==="transient"&&l[x]!==-1&&!this._activePasses[l[x]].resolvesColor&&y.describe(t).antialias&&(this._activePasses[l[x]].resolvesColor=!0)}}for(let m=0;m<o;m++){let g=n[m];g!==-1&&(this._acquireAt[g].push(m),this._releaseAt[a[m]].push(m));let f=l[m];f!==-1&&this._resources[m].type==="color"&&this._activePasses[f].finishedColors.push(d[m])}let u=this._camerasSeen;u.clear();for(let m=s-1;m>=0;m--){let g=this._activePasses[m],f=g.pass.camera;if(!f?.renderTexture||u.has(f))continue;let w=this._cameraTarget(f);l[w.color._id]===m&&(u.add(f),g.copyCameras.push(f),g.finishedColors.push(w.texture))}}prepareCameras(t){wi(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(fo(r,t),wi(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,i=this._savedBind=e.renderTarget.getBindState(this._savedBind),s=i.target,o=!!i.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,o),c=a!==(e.type===$e.WEBGL);t.defaultFrontFaceInverted=a;for(let l=0;l<this._activePasses.length;l++)this._activePasses[l].pass.prepare?.(t);for(let l=0;l<this._activePasses.length;l++){let d=this._activePasses[l],{pass:h}=d,u=this._acquireAt[l];for(let _=0;_<u.length;_++){let S=this._resources[u[_]],M=S.describe(t),E=Tr.getOptimalTexture(M);M.label&&(E.source.label=M.label),S.texture=E}let{target:m,flipY:g,frame:f}=this._resolveTarget(d,l,t,c,o);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=s,n.clear=ct.NONE,n.frame=Pt(t.view3d.camera).frame,n.flipY=o,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let _=this._resolveClear(d,l);if(n.target=m,n.clear=_,n.frame=f??void 0,n.flipY=g,e.renderTarget.bind(n),(_&ct.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,f){let S=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=Ni(f,S,Jl)}}let w=d.sampleAccesses,x=d.lastSampleSourceUids;for(let _=0;_<w.length;_++){let S=w[_],M=S.binding,E=S.handle;E._kind==="depth"&&this._depthResolvedAtByResId[E._id]!==-1&&(E=this._depthResolveByResId[E._id]);let L=this._bindResource(E,t);M.group.setResource(L,M.slot),M.styleSlot!==void 0&&M.group.setResource(L.style,M.styleSlot);let Y=L,be=Y?.source?.uid??Y?.uid??-1;if(be!==x[_]&&(x[_]=be,e.type===$e.WEBGPU&&h.bit!==void 0)){let z=t.view3d._meshBatches;for(let V=0;V<z.length;V++){let ge=z[V].drawLists[h.bit];ge&&ge.gpuData.bundleDirtyId++}}}let y=m!==null&&h.camera&&h.camera!==t.view3d.camera?h.camera:null,v=y&&mo(y,t,t.activeViewport,this.resolution);if(y===null)h.render(t);else if(v){let _=t.activeViewport;r.setViewport(v),t.activeViewport=v,h.render(t),t.activeViewport=_,r.setViewport(_)}let T=d.depthResolves;for(let _=0;_<T.length;_++)this._resolveDepth(d,T[_],m,r,t);let C=T.length>0;!C&&d.resolvesColor&&(r.resolveColor(),C=!0);let D=d.copyCameras;for(let _=0;_<D.length;_++){let S=D[_],M=S.renderTexture,E=this._drawTarget(S,t),L=M.source.format;this._cameraTargetFormat(S)===L?r.copyColor(E,M,t):(!C&&E.target.colorTexture.source.antialias&&(r.resolveColor(),C=!0),r.outputColor(E,M,t,or(L)?null:t.view3d.toneMapping))}let F=d.finishedColors;for(let _=0;_<F.length;_++){let S=F[_],M=this.getTexture(S,t).source;!C&&M.antialias&&this._resources[S._id].kind==="transient"&&!this._cameraTargetColors.has(S._id)&&(r.resolveColor(),C=!0),M.autoGenerateMipmaps&&r.generateMips(S,t)}let A=this._releaseAt[l];for(let _=0;_<A.length;_++){let S=this._resources[A[_]];Tr.returnTexture(S.texture),S.texture=null}}e.renderTarget.bind(i),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let i=this._resources[t._id];return i.cachedDepthViewSource!==r&&(i.cachedDepthView?.destroy(),i.cachedDepthView=new Ps(r,{aspect:"depth-only"}),i.cachedDepthViewSource=r),i.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let i=r.getter(e);if(i instanceof ie)return i;let s=i.source;return(!r.cachedTexture||r.cachedTexture.source!==s)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new ie({source:s})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let i=this._passes[r];if(i.colorHandles.length<2)continue;let s=[];for(let o=0;o<i.colorHandles.length;o++){let n=this._resources[i.colorHandles[o]._id];s.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}ia(i.pass.name,s,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],i={width:0,height:0,format:Qr,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",s=>{let o=r.describe(s);return i.width=o.width,i.height=o.height,i.format=o.format,i.label??=`${o.label??"depthTransient"}Resolve`,i})}_resolveDepth(t,e,r,i,s){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:o,source:n}=this.getTexture(e,s),a=this.getTexture(this._depthResolveByResId[e._id],s);Zr.target=r,Ni(o,n.resolution,Zr.viewport),i.copyDepth(Zr,a,s),Zr.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,i,s){let o=eh,n=t.attachments;if(n===null)return o.target=null,o.flipY=s,o.frame=null,o;let a=t.colorHandles,c=!1,l=null,d=s;if(n.colors)for(let h=0;h<a.length;h++){let u=a[h]._id,m=this._resources[u],g=this._attachmentSource(m,r);l===null&&m.kind==="transient"&&(l=m.texture.frame,d=this._cameraTargetColors.has(u)?s:i),n.colors[h].texture!==g&&(n.colors[h].texture=g,c=!0)}if(t.depthHandle!==null){let h=this._resources[t.depthHandle._id],u=this._attachmentSource(h,r);l===null&&h.kind==="transient"&&(l=h.texture.frame,d=i),n.depth.texture!==u&&(n.depth.texture=u,c=!0)}return o.flipY=d,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),o.target=t.cachedTarget,n.colors&&o.target!==r.defaultTarget&&this._setColorAttachments(o.target,t,e),o.frame=l,o}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:i,source:s}=this.getTexture(t,e),o=.5/s.pixelWidth,n=.5/s.pixelHeight;r[0]=o,r[1]=n,r[2]=i.width/s.pixelWidth-o,r[3]=i.height/s.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,i=this._defaultCacheKey;i.colors[0].texture===e&&i.depth.texture===r||(i.colors[0].texture=e,i.depth.texture=r,this._renderTargetCache.addToCache(i,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let i=t.colorAttachments,s=i.length>1;for(let o=0;o<i.length;o++){let n=i[o],a=e.colorHandles[o]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),s){let l=this._effectiveLoadOp(a,r);n.loadOp!==l&&(n.loadOp=l)}}}_resolveClear(t,e){let r=t.record.accesses,i=!1,s=!1;for(let o=0;o<r.length;o++){let n=r[o];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?i=!0:n.handle._kind==="depth"&&(s=!0))}return i&&s?ct.ALL:i?ct.COLOR:s?ct.DEPTH:ct.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,i=e.uid,s=r?r.uid:-1,o=this._lastColorUid!==-1&&i!==this._lastColorUid,n=this._lastDepthUid!==-1&&s!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(o||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=ie.EMPTY.source,this._defaultCacheKey.depth.texture=ie.EMPTY.source),this._lastColorUid=i,this._lastDepthUid=s,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let i=e[r];if(this._resources[i.handle._id].kind!=="transient")continue;let s=i.binding,o=i.handle._kind==="depth"?kr:ie.EMPTY.source;s.group.setResource(o,s.slot),s.styleSlot!==void 0&&s.group.setResource(ie.EMPTY.source.style,s.styleSlot)}}}};var aa={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},zi={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},ca=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,la={vertex:ca,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},ha={vertex:ca,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function da(){let e=[],r=i=>{let s=[0,1,2,0,2,3];for(let o=0;o<s.length;o++){let n=i[s[o]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new zt({attributes:{aPosition:e}})}function ua(){let t=new Sr;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var ma=`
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
`,th={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${ma}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:la},rh={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${ma}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:ha},fa=class extends Le{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:W.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=da(),this._state=ua(),this._cubeBindGroup=new Nt({uCube:sr.source,uCubeSampler:sr.source.style}),this._gradientUniforms=new at({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new Nt({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let i,s,o,n=null;r instanceof Xe?(i=aa,n=Js(!or(r.source.format)),s=th,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),o=this._cubeBindGroup):(i=zi,s=rh,typeof r=="number"?(mt(this._skyColor,0,Ue.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):po(r,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==i||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[i];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,s),this._cachedToneBit=a,this._cachedBackgroundBit=i,this._cachedDecodeBit=n,i===zi&&(this._cubeBindGroup.setResource(sr.source,"uCube"),this._cubeBindGroup.setResource(sr.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Pt(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var _t=class extends Le{_forward;cullResults=new go;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&W.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let i=e[r].drawLists[this.bit];if(i&&i.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var pa=class extends _t{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:W.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var ga=class extends Le{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:W.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var _a=class extends Le{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:W.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===$e.WEBGL&&!r.backBuffer.useBackBuffer&&Ye(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var xa=class extends Le{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:W.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var ya=class extends _t{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:W.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var va=class extends _t{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:W.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var ba=class extends _t{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:W.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var wa={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var Ui={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var Ta={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var Ca={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var Da={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Sa={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Ia=24;function ih(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let i=t.splits;e[r+20]=i?.[0]??1e30,e[r+21]=i?.[1]??1e30,e[r+22]=i?.[2]??1e30,e[r+23]=i?.[3]??1e30}var Pa=class{data=new Float32Array(ho*Ia);_count=0;get count(){return this._count}reset(){this._count=0}add(t){ih(t,this.data,this._count*Ia),this._count++}};var sh=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function Ba(t,e){return e==="rgba8unorm"&&t.type===$e.WEBGL?!1:sh.has(e)}var kt=class ka{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new J,this.direction=r!==void 0?r:new J(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new ka().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new J,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new J;let i=e.x-this.origin.x,s=e.y-this.origin.y,o=e.z-this.origin.z,n=i*this.direction.x+s*this.direction.y+o*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,i=e.y-this.origin.y,s=e.z-this.origin.z,o=r*this.direction.x+i*this.direction.y+s*this.direction.z;if(o<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*o,a=this.origin.y+this.direction.y*o,c=this.origin.z+this.direction.z*o,l=n-e.x,d=a-e.y,h=c-e.z;return l*l+d*d+h*h}intersectSphere(e,r){let i=this.intersectSphereT(e);return i===-1?null:this.at(i,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,i=e.center.y-this.origin.y,s=e.center.z-this.origin.z,o=r*this.direction.x+i*this.direction.y+s*this.direction.z,n=r*r+i*i+s*s-o*o,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),l=o-c,d=o+c;return d<0?-1:l<0?d:l}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?(r||=new J,r.copyFrom(this.origin)):null;let s=-e.distanceToPoint(this.origin)/i;return s<0?null:this.at(s,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let i=this.intersectBoxT(e);return i===-1?null:this.at(i,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,i=1/this.direction.y,s=1/this.direction.z,o=this.origin,n,a,c,l,d,h;return r>=0?(n=(e.min.x-o.x)*r,a=(e.max.x-o.x)*r):(n=(e.max.x-o.x)*r,a=(e.min.x-o.x)*r),i>=0?(c=(e.min.y-o.y)*i,l=(e.max.y-o.y)*i):(c=(e.max.y-o.y)*i,l=(e.min.y-o.y)*i),n>l||c>a||((c>n||Number.isNaN(n))&&(n=c),(l<a||Number.isNaN(a))&&(a=l),s>=0?(d=(e.min.z-o.z)*s,h=(e.max.z-o.z)*s):(d=(e.max.z-o.z)*s,h=(e.min.z-o.z)*s),n>h||d>a)||((d>n||Number.isNaN(n))&&(n=d),(h<a||Number.isNaN(a))&&(a=h),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var qt=class Ma{x=0;y=0;static get shared(){return Gi.x=0,Gi.y=0,Gi}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new Ma(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,i=this){return i.x=this.x+e.x*r,i.y=this.y+e.y*r,i}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,i=this){return i.x=gi(this.x,e.x,r.x),i.y=gi(this.y,e.y,r.y),i}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let i=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*i,r.y=this.y*i,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,i=this.y-e.y;return Math.sqrt(r*r+i*i)}distanceToSquared(e){let r=this.x-e.x,i=this.y-e.y;return r*r+i*i}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let i=this.x,s=this.y,o=e.elements;return r.x=o[0]*i+o[3]*s+o[6],r.y=o[1]*i+o[4]*s+o[7],r}rotate(e,r=this){let i=Math.cos(e),s=Math.sin(e),o=this.x,n=this.y;return r.x=o*i-n*s,r.y=o*s+n*i,r}rotateAround(e,r,i=this){let s=Math.cos(r),o=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return i.x=n*s-a*o+e.x,i.y=n*o+a*s+e.y,i}},Gi=new qt;function Ra(){return{point:new J,normal:new J,uv:new qt,distance:-1,triangleIndex:-1}}function Kt(){return{target:null,point:new J,localPoint:new J,normal:new J,uv:new qt,distance:-1,triangleIndex:-1}}function Aa(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Fa(t,e,r,i=1/0){if(e.topology!=="triangle-list")return-1;let s=e.bounds3D,o=t.intersectBoxT(s);if(o===-1||o>=i&&!s.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,l=c?c.data:null,d=l?l.length/3:a.length/9,h=t.origin.x,u=t.origin.y,m=t.origin.z,g=t.direction.x,f=t.direction.y,w=t.direction.z,x=i,y=-1,v=0,T=0,C=0,D=0,F=0;for(let S=0;S<d;S++){let M=l?l[S*3]:S*3,E=l?l[S*3+1]:S*3+1,L=l?l[S*3+2]:S*3+2,Y=a[M*3],be=a[M*3+1],z=a[M*3+2],V=a[E*3],ge=a[E*3+1],Se=a[E*3+2],O=a[L*3],N=a[L*3+1],q=a[L*3+2],Q=V-Y,te=ge-be,ce=Se-z,ue=O-Y,Ve=N-be,Be=q-z,He=f*Be-w*Ve,we=w*ue-g*Be,Me=g*Ve-f*ue,Ie=Q*He+te*we+ce*Me;if(Ie>-1e-7&&Ie<1e-7)continue;let nt=1/Ie,_e=h-Y,De=u-be,k=m-z,G=nt*(_e*He+De*we+k*Me);if(G<0||G>1)continue;let le=De*ce-k*te,Tt=k*Q-_e*ce,Rt=_e*te-De*Q,re=nt*(g*le+f*Tt+w*Rt);if(re<0||G+re>1)continue;let Ct=nt*(ue*le+Ve*Tt+Be*Rt);Ct<1e-7||Ct>=x||(x=Ct,y=S,v=G,T=re,C=te*Be-ce*Ve,D=ce*ue-Q*Be,F=Q*Ve-te*ue)}if(y<0)return-1;let A=Math.sqrt(C*C+D*D+F*F);A>0?r.normal.set(C/A,D/A,F/A):r.normal.set(0,0,0),r.point.set(h+g*x,u+f*x,m+w*x),r.distance=x,r.triangleIndex=y;let _=e.attributes.aUV?.buffer.data;if(_ instanceof Float32Array&&l){let S=l[y*3],M=l[y*3+1],E=l[y*3+2],L=1-v-T;r.uv.x=_[S*2]*L+_[M*2]*v+_[E*2]*T,r.uv.y=_[S*2+1]*L+_[M*2+1]*v+_[E*2+1]*T}else if(_ instanceof Float32Array){let S=y*3,M=y*3+1,E=y*3+2,L=1-v-T;r.uv.x=_[S*2]*L+_[M*2]*v+_[E*2]*T,r.uv.y=_[S*2+1]*L+_[M*2+1]*v+_[E*2+1]*T}else r.uv.x=v,r.uv.y=T;return x}function Ea(t){if(t instanceof ye){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof pe||t instanceof ae){let{min:e,max:r}=t instanceof ae?t.bounds3D:t,i=Math.max(e.x*e.x,r.x*r.x),s=Math.max(e.y*e.y,r.y*r.y),o=Math.max(e.z*e.z,r.z*r.z);return i+s+o}return t.boundingRadiusSq}function La(t,e,r,i=1/0){if(e instanceof pe){let s=t.intersectBoxT(e);return s===-1?-1:(t.at(s,r.point),r.distance=s,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,s)}if(e instanceof ye){let s=t.intersectSphereT(e);return s===-1?-1:(t.at(s,r.point),r.distance=s,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,s)}return e instanceof ae?Fa(t,e,r,i):e.raycast(t,r)}var Mt={};function tt(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:Mt,hit:Kt(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,Oa)),r}var Oa={hit3D:{configurable:!0,get(){let t=tt(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=tt(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=tt(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(Cs.prototype,Oa);var za=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],Va=200,oh=6e4,Ua=Object.create(null);for(let t of[...za,"mouseover","mouseout","wheel"])t.endsWith("outside")||(Ua[t]={onKey:"on"+t,captureKey:t+"capture"});function Oe(t,e,r){let i=t,s=t._events[e];if(s)if("fn"in s)s.once&&i.removeListener(e,s.fn,void 0,!0),s.fn.call(s.context,r);else for(let o=0,n=s.length;o<n&&!r.propagationImmediatelyStopped;o++)s[o].once&&i.removeListener(e,s[o].fn,void 0,!0),s[o].fn.call(s[o].context,r)}var nh=0,ah=1,Na=2,Hi=3;function We(t,e){return t[e]}var Ki=!1;br.register({clear:()=>{Ki=!1}});function qi(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var Ga=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=Mt;_movePick3D=null;_cursorFallback;_lastHit=Kt();_raycastHit=Kt();_scratchWorldRay=new kt;_scratchGlobal=new qt;_scratchLocalRay=new kt;_scratchNormalMatrix=new ne;_scratchWorldPoint=new J;_scratchCenter=new J;_scratchHit=Ra();_scratchClipRay=new kt;_scratchClipPoint=new J;constructor(t){this._view=t,t.eventMode="static";for(let e of za)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=Mt,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!Ki&&Cr.defaultEventMode!==void 0&&(Ki=!0,Cr.defaultEventMode!=="passive"&&oe(`The renderer eventMode default ('${Cr.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,i=r.width,s=r.height,o=(t+r.anchor.x*i)/i,n=(e+r.anchor.y*s)/s;return o>=0&&o<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,i=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(i.x,i.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let s=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,s)?(e||(this._raycastHit=Kt()),s):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let i=this._interactiveList,s=i.pop();s!==t&&(i[r]=s,s._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,i=t.origin.x,s=t.origin.y,o=t.origin.z,n=this._clipVolumeCount>0?++nh:0,a=1/0,c=null,l=null,d=!1;for(let h=0;h<r.length;h++){let u=r[h],m=u._hitVolumeResolved??u._getDefaultHitVolume();if(!m||u._worldVisible===0)continue;let g=u.worldTransform.elements;this._scratchCenter.set(g[12],g[13],g[14]);let f=Ea(m)*u._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>f||n!==0&&!this._passesClipPrefilter(u,t,n))continue;let w=this._toLocalRay(t,u._getInverseWorldTransform());if(La(this._scratchLocalRay,m,this._scratchHit,a*w)<0)continue;this._scratchHit.point.applyAffineMatrix4(u.worldTransform,this._scratchWorldPoint);let x=this._scratchWorldPoint.x-i,y=this._scratchWorldPoint.y-s,v=this._scratchWorldPoint.z-o,T=Math.sqrt(x*x+y*y+v*v);if(T>=a)continue;let C=this._resolvePickTarget(u,this._scratchWorldPoint);C&&(a=T,c=C,l=u,d=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(d?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let i=t.direction,s=e.elements,o=s[0]*i.x+s[4]*i.y+s[8]*i.z,n=s[1]*i.x+s[5]*i.y+s[9]*i.z,a=s[2]*i.x+s[6]*i.y+s[10]*i.z,c=Math.sqrt(o*o+n*n+a*a)||1,l=1/c;return r.direction.x=o*l,r.direction.y=n*l,r.direction.z=a*l,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,i=t.isInteractive()?t:null,s=t.parent;for(;s;){if(!s._interactiveChildren||s._eventMode==="none"||r&&s._hitVolumeInput!==null&&!this._clipContains(s,e))return null;i===null&&s.isInteractive()&&(i=s),s=s.parent}return i}_passesClipPrefilter(t,e,r){let i=t.parent;for(;i;){let s=i._hitVolumeInput!==null?i._hitVolumeResolved:null;if(s!==null){if(i._clipRayStamp!==r){i._clipRayStamp=r;let o=e.applyMatrix4(i._getInverseWorldTransform(),this._scratchClipRay);s instanceof pe?i._clipRayHit=o.intersectBoxT(s)!==-1:s instanceof ye?i._clipRayHit=o.intersectSphereT(s)!==-1:s instanceof ae?i._clipRayHit=o.intersectBoxT(s.bounds3D)!==-1:i._clipRayHit=!0}if(!i._clipRayHit)return!1}i=i.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let i=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof pe||r instanceof ye?r.containsPoint(i):r instanceof ae?r.bounds3D.containsPoint(i):r.containsPoint===void 0||r.containsPoint(i)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),i=!1;if(r){r.lastEventTime=e.timeStamp;let s=r.overPath?qi(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,s,null),s){let o=e.pointerType==="mouse"||e.pointerType==="pen";i=this._emit3DChain(e,"pointerout",s),o&&this._emit3DChain(e,"mouseout",s),this._emitEnterLeaveWalk(e,s,null,!1,o)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,i&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let i=this._getPointerRecord(e.pointerId,e.timeStamp),s=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let o=this._emit3DChain(e,"pointerover",r);s&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,s),i.overPath&&this._releasePath(i.overPath),i.overPath=this._capturePath(r),o&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,i=this._getPointerRecord(e.pointerId,e.timeStamp),s=e.button??0,o=i.pressPathByButton[s];o?this._releasePath(o):i.heldPressCount++,i.pressPathByButton[s]=r?this._capturePath(r):this._acquirePath(),i.clickToken=Mt,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let i=this._pointerRecords.get(e.pointerId);if(!i&&r&&(i=this._getPointerRecord(e.pointerId,e.timeStamp)),i){i.lastEventTime=e.timeStamp;let s=i.overPath?qi(i.overPath):null;if(s!==r){let o=e.pointerType==="mouse"||e.pointerType==="pen";s&&(this._writeFields(e,s,r),this._emit3DChain(e,"pointerout",s),o&&this._emit3DChain(e,"mouseout",s),this._isInChain(s,r)||this._emitEnterLeaveWalk(e,s,r,!1,o)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),o&&this._emit3DChain(e,"mouseover",r),(!s||!this._isInChain(r,s))&&this._emitEnterLeaveWalk(e,r,s,!0,o)),i.overPath&&this._releasePath(i.overPath),i.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,i=r?this._capturePath(r):null,s=!1;this._writeFields(e,r,r),r&&(s=this._emit3DChain(e,t,r,i)),this._reconcileRelease(e,i,!0),i&&this._releasePath(i),s&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let i=r.clickTarget3D;if(this._writeFields(e,i,this._currentPick3D),!i)return;let s=e.detail;e.detail=r.clickDetail;let o;try{o=this._emit3DChain(e,t,i)}finally{e.detail=s}o&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let i=this._pointerRecords.get(t.pointerId);i&&(i.lastEventTime=t.timeStamp);let s=t.button??0,o=i?i.pressPathByButton[s]:null;if(!i||!o)return;let n=qi(o);i.pressPathByButton[s]=null,i.heldPressCount--,this._releasePath(o);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(i.clickTarget3D=a,i.clickDetail=a?this._countClick(t.pointerId,s,a):0,i.clickToken=t.nativeEvent):i.heldPressCount===0&&this._freePointerRecord(t.pointerId,i)}_emitUpOutsideWalk(t,e,r){let i=t.pointerType,s=null,o="";i==="touch"?(s="touchendoutside",o="ontouchendoutside"):(i==="mouse"||i==="pen")&&(s=t.button===2?"rightupoutside":"mouseupoutside",o=t.button===2?"onrightupoutside":"onmouseupoutside");let n=tt(t),a=t,c=a.type,l=t.target,d=t.currentTarget,h=n.target,u=n.currentTarget,m=t.path,g=t.eventPhase,f=t.propagationStopped,w=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Hi,t.target=e,n.target=e;let x=e;try{for(;x&&(r===null||!r.includes(x));)x.isInteractive()&&(t.currentTarget=x,n.currentTarget=x,a.type="pointerupoutside",We(x,"onpointerupoutside")?.call(x,t),Oe(x,"pointerupoutside",t),s&&(a.type=s,We(x,o)?.call(x,t),Oe(x,s,t))),x=x.parent}finally{a.type=c,t.target=l,t.currentTarget=d,n.target=h,n.currentTarget=u,t.path=m,t.eventPhase=g,t.propagationStopped=f,t.propagationImmediatelyStopped=w}return x}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let i=performance.now(),s=this._clickHistories.get(t);s||(this._sweepClickHistories(i),s=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,s)),s.lastClickTime=i;let o=s.byButton[e];return o||(o=s.byButton[e]={clickCount:0,target:null,timeStamp:0}),o.target===r&&i-o.timeStamp<Va?o.clickCount++:o.clickCount=1,o.target=r,o.timeStamp=i,o.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=Va){let i=r.byButton;for(let s=0;s<i.length;s++){let o=i[s];o&&(o.clickCount=0,o.target=null,o.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:Mt},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=oh&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let i=0;i<r.length;i++){let s=r[i];s&&(this._releasePath(s),r[i]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=Mt,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let i=tt(t);r!==null&&Aa(this._lastHit,i.hit),i.hasHit=r!==null,i.target=e,i.token=t.nativeEvent}_emit3DChain(t,e,r,i){let s=tt(t),o=t,n=o.type,a=t.target,c=t.currentTarget,l=s.currentTarget,d=t.path,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,o.type=e,t.target=r;let{onKey:g,captureKey:f}=Ua[e],w=i==null,x=i??this._capturePath(r);t.path=x;let y=!1;try{t.eventPhase=ah;for(let v=0,T=x.length-1;v<T;v++){let C=x[v];if(C.isInteractive()&&(t.currentTarget=C,s.currentTarget=C,We(C,g)?.call(C,t),Oe(C,f,t),t.propagationStopped||t.propagationImmediatelyStopped)){y=!0;break}}if(!y&&r.isInteractive()&&(t.eventPhase=Na,t.currentTarget=r,s.currentTarget=r,We(r,g)?.call(r,t),Oe(r,f,t),Oe(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(y=!0)),!y){t.eventPhase=Hi;for(let v=x.length-2;v>=0;v--){let T=x[v];if(T.isInteractive()&&(t.currentTarget=T,s.currentTarget=T,We(T,g)?.call(T,t),Oe(T,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){y=!0;break}}}}finally{w&&this._releasePath(x),o.type=n,t.target=a,t.currentTarget=c,s.currentTarget=l,t.path=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}return y}_emitEnterLeaveWalk(t,e,r,i,s){let o=i?"pointerenter":"pointerleave",n=i?"pointerentercapture":"pointerleavecapture",a=i?"onpointerenter":"onpointerleave",c=i?"mouseenter":"mouseleave",l=i?"mouseentercapture":"mouseleavecapture",d=i?"onmouseenter":"onmouseleave",h=tt(t),u=t,m=u.type,g=t.target,f=t.currentTarget,w=t.path,x=t.eventPhase,y=t.propagationStopped,v=t.propagationImmediatelyStopped,T=h.target,C=h.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Na;let D=e;try{for(;D&&(i?D!==r:!this._isInChain(D,r));)D.isInteractive()&&(h.target=D,h.currentTarget=D,t.target=D,t.currentTarget=D,u.type=o,We(D,a)?.call(D,t),Oe(D,n,t),Oe(D,o,t),s&&(u.type=c,We(D,d)?.call(D,t),Oe(D,l,t),Oe(D,c,t))),D=D.parent}finally{h.target=T,h.currentTarget=C,u.type=m,t.target=g,t.currentTarget=f,t.path=w,t.eventPhase=x,t.propagationStopped=y,t.propagationImmediatelyStopped=v}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let i=tt(t),s=t.pointerType,o=null,n="";s==="touch"?(o="globaltouchmove",n="onglobaltouchmove"):(s==="mouse"||s==="pen")&&(o="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,l=t.currentTarget,d=i.currentTarget,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Hi;try{for(let g=0;g<e.length;g++){let f=e[g],w=f._events;w.globalpointermove===void 0&&!f.onglobalpointermove&&(o===null||w[o]===void 0&&!We(f,n))||f.isInteractive()&&f._worldVisible!==0&&this._resolvePickTarget(f)&&(t.currentTarget=f,i.currentTarget=f,a.type="globalpointermove",We(f,"onglobalpointermove")?.call(f,t),Oe(f,"globalpointermove",t),o&&(a.type=o,We(f,n)?.call(f,t),Oe(f,o,t)))}}finally{a.type=c,t.currentTarget=l,i.currentTarget=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}}};function Wt(t){let e=!1,r=t.parent;for(;r;){let i=r._eventMode;if(i==="none"||!r._interactiveChildren)return 0;(i==="static"||i==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function Wi(t,e,r){let i=t.children;for(let s=0;s<i.length;s++){let o=i[s],n=o._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&o._hasPickVolume())&&e._addInteractive(o),o._interactiveChildren&&Wi(o,e,r||a)}}function ji(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i];s._pickIndex!==-1&&e._removeInteractive(s),s._eventMode!=="none"&&s._interactiveChildren&&ji(s,e)}}function Ha(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i],o=s._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&s._hasPickVolume()&&e._addInteractive(s),s._interactiveChildren&&Ha(s,e)))}}function qa(t,e){let r=t.children;for(let i=0;i<r.length;i++){let s=r[i],o=s._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&s._pickIndex!==-1&&e._removeInteractive(s),s._interactiveChildren&&qa(s,e)))}}var Ka={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,i=e==="dynamic",s=-1,o=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(s=Wt(this),s!==0&&(o=this._isPickCandidate()||s===2));let n=this._pickIndex!==-1;o!==n?o?r._addInteractive(this):r._removeInteractive(this,i):n&&i!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",l=e==="none"||!this._interactiveChildren,d=t==="none"||!this._interactiveChildren;a===c&&l===d||l&&d||this.children.length===0||(s===-1&&(s=Wt(this)),s!==0&&(d?ji(this,r):l?Wi(this,r,c||s===2):s!==2&&(c?Ha(this,r):qa(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=Wt(this);if(r===0)return;let i=this._view3d.events;t?Wi(this,i,this.isInteractive()||r===2):ji(this,i)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=Fr(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&Wt(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new ne,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var Wa={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function $i(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var lr=class Jr extends ae{static defaultOptions={...ae.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return Jr._spriteQuad??=(()=>{let e=new Jr({flipV:!0});return e.destroy=wr,e})()}constructor(e={}){let r={...Jr.defaultOptions,...e},{width:i,height:s,flipV:o}=r,n=$i(r.widthSegments,1),a=$i(r.heightSegments,1),c=(n+1)*(a+1),l=n*a*2,d=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),m=c>65536?new Uint32Array(l*3):new Uint16Array(l*3),g=i*.5,f=s*.5,w=1/n,x=1/a,y=0,v=0,T=0;for(let F=0;F<=a;++F){let A=F*x;for(let _=0;_<=n;++_){let S=_*w;d[y++]=S*i-g,d[y++]=A*s-f,d[y++]=0,h[v++]=0,h[v++]=0,h[v++]=1,u[T++]=S,u[T++]=o?1-A:A}}let C=n+1,D=0;for(let F=0;F<a;++F){let A=(F+0)*C,_=(F+1)*C;for(let S=0;S<n;++S){let M=A+S,E=_+S;m[D++]=M,m[D++]=M+1,m[D++]=E,m[D++]=E,m[D++]=M+1,m[D++]=E+1}}super({...r,positions:d,normals:h,uvs:u,indices:m})}};var ja={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},$a={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},Xa={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},Ya={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},Qa={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},Za={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var tc={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},Ja=new WeakMap,ch=0;function lh(t,e){let r=Ja.get(t);if(r)return r;let i=Object.create(null);if(e)for(let s in e.uniformStructures)i[s]=e.uniformStructures[s].type;return r={name:`effectFragment:${ch++}`,bindings:{fx:i},gpu:{header:t.gpu},gl:{header:t.gl}},Ja.set(t,r),r}function hh(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=ie.WHITE.source,r.uTextureSampler=new _i({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=ie.WHITE.source,r.uTexture2Sampler=new _i({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=kr);let i=new Nt(r);return{group:i,color:e.color?{group:i,slot:"uTexture"}:null,color2:e.color2?{group:i,slot:"uTexture2"}:null,depth:e.depth?{group:i,slot:"uFxDepthTexture"}:null}}var ec=[0,0,1,1],rt=class extends Le{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:W.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new Sr;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=hh(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new at({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(ec),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(ec),type:"vec4<f32>"}}),this._fxhBindGroup=new Nt({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Pt(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(Zs(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=Pt(e).projection.elements,i=this._fxhUniforms.uniforms.uFxClip;i[0]=e.near,i[1]=e.far,i[2]=r[0],i[3]=this._isWebGL?r[5]:-r[5];let s=this._fxhUniforms.uniforms.uFxTexel;s[0]=1/t.activeViewport.width,s[1]=1/t.activeViewport.height;let o=t.renderer.renderTarget.isFrontFaceInverted();s[2]=(this._isWebGL?0:1)^(o!==t.defaultFrontFaceInverted?1:0),s[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[ja];this._reads.color&&t.push($a),this._reads.color2&&t.push(Xa),this._reads.depth&&t.push(this._isWebGL?Qa:Ya),t.push(lh(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,Za)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var rc=class extends rt{constructor(t){super({renderer:t.renderer,label:"output",fragment:tc,reads:{color:t.source},writes:t.writes??null,extraBits:_o(t.toneMapping)})}};var ic=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var sc=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,hr=class extends ic{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,i){t.uniforms[e][r]=i,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let i=sc.test(r.gpu)||sc.test(r.gl);t.addPass(new rt({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:i?t.sceneDepth:void 0},writes:e.output}))}};var dr=class extends ee{batch;constructor(t){let{size:e,parent:r,cull:i,instanceData:s,...o}=de(t);super({label:"BatchedMesh3D",...o}),this.batch=new Yr({size:e,renderData:this,instanceData:s}),this.batch.cull=i??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,i,s,o){this.batch.setInstanceDataAt(t,e,r,i,s,o)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let i=e[r].geometry;i&&(t.has(i)||(t.add(i),i.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=dt(t,"geometry"),r=dt(t,"material");if(e||r){let i=new Set,s=new Set;for(let o of this.batch.items)e&&o.geometry&&!i.has(o.geometry)&&(i.add(o.geometry),o.geometry.destroy(!0)),r&&o.material&&!s.has(o.material)&&(s.add(o.material),o.material.destroy(t))}this.batch.destroy()}};var ei=class xt extends ee{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new ne;view=new ne;viewProjection=new ne;frustum=new co;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new Vt(0,0,1,1);jitter=new yr;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:i,zoom:s,near:o,far:n,orthographicSize:a,clippingPlane:c,renderTexture:l,...d}={...xt.defaultOptions,...de(e)};super({label:"Camera3D",...d}),this.mode=r,this.fov=i,this.zoom=s,this.near=o,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=l??null}usePerspective(e=xt.defaultOptions.fov,r=xt.defaultOptions.near,i=xt.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=i}useOrthographic(e=xt.defaultOptions.orthographicSize,r=xt.defaultOptions.near,i=xt.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=i}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let i=this.orthographicSize/this.zoom;r.makeOrthographic(-i,i,i/e,-i/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*xr/2)/this.zoom}};var it=class extends ee{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:i,shadow:s,...o}=t;super(o),this._color=new Ue(e),this.intensity=r??1,this.castShadow=i??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},s&&(s.bounds!==void 0&&(this.shadow.bounds=s.bounds),s.cascades!==void 0&&(this.shadow.cascades=s.cascades),s.update!==void 0&&(this.shadow.update=s.update),s.maxDistance!==void 0&&(this.shadow.maxDistance=s.maxDistance),s.lambda!==void 0&&(this.shadow.lambda=s.lambda),s.bias!==void 0&&(this.shadow.bias=s.bias),s.normalBias!==void 0&&(this.shadow.normalBias=s.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(lo(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var yt=class oc extends it{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...oc.defaultOptions,...de(e)})}};var nc=class ac extends it{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:i,...s}={...ac.defaultOptions,...de(e)};super({label:"PointLight",...s}),this.range=r,this.radius=i,this.castShadow&&oe("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var cc=class lc extends it{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:i,coneAngle:s,penumbra:o,...n}={...lc.defaultOptions,...de(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=i,this.coneAngle=s,this.penumbra=o}};var Xi=new ne,hc=0,dc=class uc{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++hc;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...uc.defaultOptions,...de(e)};let{parent:r,joints:i,inverseBindMatrices:s,labels:o,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=i.length,this.parent=r,this.joints=i,this.inverseBindMatrices=s,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(o){this._labelToIndex=Object.create(null);for(let a=0;a<o.length;a++)this._labelToIndex[o[a]]=a}n&&(Xi.fromArray(n).getInverse(Xi,!0),this._bindShapeInverse=new Float32Array(Xi.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,i,s,o,n,a,c,l=1,d=1,h=1){let u=e*3;this.localPosition[u+0]=r,this.localPosition[u+1]=i,this.localPosition[u+2]=s;let m=e*4;this.localRotation[m+0]=o,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let g=e*3;this.localScale[g+0]=l,this.localScale[g+1]=d,this.localScale[g+2]=h,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?ne.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&ne.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];ne.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++hc,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:i,src:s}=e[r];s._localTransformDirty&&(s.updateLocalTransform(),s._localTransformDirty=!1);let o=s.localTransform.elements,n=s.quaternion,a=s.scale,c=i*3,l=i*4,d=this.localPosition,h=this.localRotation,u=this.localScale;(d[c]!==o[12]||d[c+1]!==o[13]||d[c+2]!==o[14]||h[l]!==Math.fround(n.x)||h[l+1]!==Math.fround(n.y)||h[l+2]!==Math.fround(n.z)||h[l+3]!==Math.fround(n.w)||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z))&&(d[c]=o[12],d[c+1]=o[13],d[c+2]=o[14],h[l]=n.x,h[l+1]=n.y,h[l+2]=n.z,h[l+3]=n.w,u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let i=e*3,s=e*4,o=e*3,n=e*16,a=this.localPosition[i+0],c=this.localPosition[i+1],l=this.localPosition[i+2],d=this.localRotation[s+0],h=this.localRotation[s+1],u=this.localRotation[s+2],m=this.localRotation[s+3],g=this.localScale[o+0],f=this.localScale[o+1],w=this.localScale[o+2],x=d+d,y=h+h,v=u+u,T=d*x,C=d*y,D=d*v,F=h*y,A=h*v,_=u*v,S=m*x,M=m*y,E=m*v;r[n+0]=(1-(F+_))*g,r[n+1]=(C+E)*g,r[n+2]=(D-M)*g,r[n+3]=0,r[n+4]=(C-E)*f,r[n+5]=(1-(T+_))*f,r[n+6]=(A+S)*f,r[n+7]=0,r[n+8]=(D+M)*w,r[n+9]=(A-S)*w,r[n+10]=(1-(T+F))*w,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=l,r[n+15]=1}};var dh=new ne,mc=new J,fc=new ht,pc=new J;function _c(t,e){if(t instanceof me)e.add(t.material);else if(t instanceof dr){let i=t.batch.items;for(let s=0;s<i.length;s++)i[s].material&&e.add(i[s].material)}let r=t.children;for(let i=0;i<r.length;i++){let s=r[i];s instanceof Qi||_c(s,e)}}function gc(t,e){if(typeof e=="function"){let i=new Map;return t.map(s=>{let o=i.get(s);return o||i.set(s,o=e(s)),o})}if(Array.isArray(e))return t.map((i,s)=>e[s]??i);let r=e;return t.map(i=>i.label!==void 0&&r[i.label]||i)}var Qi=class Yi extends ee{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof Ur&&(e={source:e});let{source:r,scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,hitVolume:c,width:l,height:d,depth:h,parent:u,materials:m,...g}={...Yi.defaultOptions,...de(e)};super({label:"Model3D",...g}),this.source=r,m&&(this._materials=gc(r.materials,m));let f=r._descriptor,w=this.skeletons,x={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:s,receiveShadow:o},{nodeMap:y,detachedSkinnedNodes:v}=x;if(f.skins&&f.skins.forEach(T=>{let C=new dc({parent:T.skeletonParent,joints:T.skeletonJoints,inverseBindMatrices:T.inverseBindMatrices,labels:T.skeletonLabels,bindShapeMatrix:T.bindShapeMatrix});if(w.push(C),!!T.skeletonNodes)for(let D=0;D<T.skeletonNodes.length;D++){let F=T.skeletonNodes[D],A=f.nodes?.[F];if(A){let _=A.position,S=A.rotation,M=A.scale;C.setLocalTRS(D,_?.[0]??0,_?.[1]??0,_?.[2]??0,S?.[0]??0,S?.[1]??0,S?.[2]??0,S?.[3]??1,M?.[0]??1,M?.[1]??1,M?.[2]??1)}y[F]={skeleton:C,boneIndex:D}}}),f.scenes&&f.scenes.length>0){let T=f.scenes[f.defaultScene??0];i&&(T=r.scene[i]||T),T.children&&T.children.forEach(C=>{let D=this._createNode(C,x);D.length&&this.addChild(...D)})}else if(f.nodes&&f.nodes.length>0){let T=this._createNode(0,x);T.length&&this.addChild(...T)}for(let[T,C]of v){let D=y[C];(D instanceof ee?D:this).addChild(y[T])}if(f.skins)for(let T=0;T<f.skins.length;T++){let C=w[T],D=f.skins[T].skeletonNodes;if(D)for(let F=0;F<D.length;F++){let A=D[F];if(v.has(A))continue;let _=y[A];_ instanceof ee&&C.bindContainerBone(F,_)}}Object.keys(r.animations).length&&(this.player=new Eo({target:this,animations:r.animations,nodeMap:y,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),l!==void 0&&(this.width=l),d!==void 0&&(this.height=d),h!==void 0&&(this.depth=h),u?.addChild(this)}_createMesh(e,r){let i=this.source.geometries[e.geometry];if(!i)return new ee;let s=e.materials||[],o=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=i[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(d,h)=>{let u=s[h],m=new me({geometry:d,material:this.materials[u],skeleton:o,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:u}),m};if(i.length===1)return c(i[0],0);let l=new ee;return i.forEach((d,h)=>l.addChild(c(d,h))),a&&(l.weights=a),l}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new ee;let{type:i,color:s,intensity:o,range:n,coneAngle:a,penumbra:c}=r;return i===0?new yt({color:s,intensity:o}):i===1?new nc({color:s,intensity:o,range:n}):i===2?new cc({color:s,intensity:o,range:n,coneAngle:a,penumbra:c}):new ee}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new ee;let{mode:i,fov:s,near:o,far:n,orthographicSize:a}=r,c=new ei({mode:i===1?"orthographic":"perspective",fov:s,near:o,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let i=this.source._descriptor,s=i.nodes?.[e];if(!s)return[];let o=s.children?.flatMap(l=>this._createNode(l,r))??[];if(s.isJoint)return o;let n;s.geometry!==void 0?n=this._createMesh(s,r):s.light!==void 0?n=this._createLight(s):s.camera!==void 0?n=this._createCamera(s):n=new ee;let a=s.skin!==void 0?i.skins?.[s.skin]:void 0,c=a!==void 0&&s.geometry!==void 0;return c?a.bindShapeMatrix&&(dh.fromArray(a.bindShapeMatrix).decompose(mc,fc,pc),n.position.copyFrom(mc),n.quaternion.copyFrom(fc),n.scale.copyFrom(pc)):(s.position&&n.position.fromArray(s.position),s.scale&&n.scale.fromArray(s.scale),s.rotation&&n.quaternion.fromArray(s.rotation)),s.label&&(n.label=s.label),s.visible===!1&&(n.visible=!1),o.length&&n.addChild(...o),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&gc(this.source.materials,e);let r=this.materials;for(let{mesh:i,index:s}of this._builtMeshes){let o=i.parent;for(;o&&o!==this;)o=o.parent;o&&(i.material=r[s])}}static from(e,r){return new Yi({...r,source:e})}unload(){super.unload();let e=new Set;_c(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function xc(t,e){let r=e.passes?.filter(_=>_.enabled)??[],i=r.filter(_=>_.stage==="beforeOpaque"),s=r.filter(_=>_.stage==="afterOpaque"),o=r.filter(_=>_.stage==="afterTransparent"),n=r.filter(_=>_.stage==="beforeToneMapping"),a=r.filter(_=>_.stage==="afterToneMapping");uh(t,n,a);let c=n.length>0,l=e.toneMapping,d=c&&l!=="custom"?l:void 0,h=Vs(e.passes??[],e.sceneOutputs),u=n.length+a.length,m=(e.composite??!1)||u>0||h.length>0,g=d||m&&u===0?["outputPass"]:[],f=[...n,...g,...a],w=f[0],x=w instanceof hr&&w.inputMips,y=t.view.antialias&&h.every(_=>Ba(t,_.format)),v=new na({globalTextureBindings:e.globalTextureBindings,defaultColor:_=>_.defaultTarget.colorTexture,defaultDepth:_=>_.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:y,autoGenerateMipmaps:x,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:y,label:"sceneDepth"}:void 0,sceneOutputs:h}),T=v.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),C=v.createDepth({label:"opaqueDepthCopy"}),D={renderer:t,opaqueColor:T,opaqueDepth:C},F=mh(v,t);for(let _ of i)_.build(v,D);v.addPass(new xa({renderer:t,attachedOutputs:h})),v.addPass(new fa({renderer:t,attachedOutputs:h})),v.addPass(new ya({renderer:t,attachedOutputs:h}));for(let _ of s)_.build(v,D);v.addPass(new ga({renderer:t,opaqueDepthHandle:C})),v.addPass(new _a({renderer:t,opaqueColorHandle:T})),v.addPass(new va({renderer:t,opaqueColorHandle:T,attachedOutputs:h})),v.addPass(new pa({renderer:t,opaqueColorHandle:T,opaqueDepthHandle:C})),v.addPass(new ba({renderer:t,attachedOutputs:h}));for(let _ of o)_.build(v,D);let A=v.sceneColor;for(let _=0;_<f.length;_++){let S=f[_],M=f[_+1],E=M===void 0?null:v.createColor({autoGenerateMipmaps:M!=="outputPass"&&M.inputMips,format:d&&_>=n.length?"rgba8unorm":void 0,label:"effectChain"});S==="outputPass"?v.addPass(new rc({renderer:t,source:A,toneMapping:d,writes:E})):S.build(v,{...D,input:A,output:E}),E&&(A=E)}return v.compile(),{graph:v,handles:{opaqueColor:T,opaqueDepth:C,shadowMap:F}}}function uh(t,e,r){for(let i of[...e,...r])if(!(i instanceof hr))throw new Error(`${i.constructor.name}: the '${i.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&eo(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function mh(t,e){let r,i=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:i}),t.addPass(r),i}var fh=new pe,ph=new ye;function Zi(t,e,r){let{center:i,radius:s}=ph.setFromBox(e.getLocalBounds(fh)),o=s>0?s:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),l=o/Math.sin(Math.min(c,a));t.near=l/100,t.far=l*100,t.position.set(i.x,i.y,i.z+l)}var yc=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var gh={linear:Sa,exponential:Da,exp2:Ca},_h=-1,vc=new vr,jt=new yr,$t=new ne,st=new ne,je=new J,xh=new kt,ur=class Ji extends Ts{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new ys({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=Rr.none;_fog=null;_fogBit=null;_environment=null;_envBit=Ui;_meshSlots=new yc;meshes=new Ut("_allMeshIndex");_skinnedMeshes=new Ut("_skinnedMeshIndex");_morphedMeshes=new Ut("_morphedMeshIndex");_sceneBatch=new Yr({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new ta;_shadowDataList=new Pa;_hasShadows=!1;_bonePit=new Yn;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:i,width:s,height:o,anchor:n,shadowQuality:a,shadowFilter:c,environment:l,background:d,toneMapping:h,exposure:u,fog:m,cull:g,composite:f,resolution:w,graph:x,passes:y,parent:v,autoResize:T,...C}={...Ji.defaultOptions,...de(e)};this.events=new Ga(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=l??null,this.background=d??null,this._toneMapping=h,this.exposure=u,this._composite=f??!1,this.resolution=w??"inherit",this._buildGraph=x,y&&(this._passes=y.slice()),m&&(this.fog=m),this.anchor=n,this._width=s,this._height=o,this.autoResize=T,this.root=r??new ee,this._attach(this.root),this._sceneBatch.cull=g??"gpu",this.camera=i??new ei,Object.assign(this,C),v?.addChild(this)}static from(e,r={}){let{scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c,light:l,...d}=r,h=new Qi({source:e,scene:i,castShadow:s,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c}),u=d.camera??h.cameras[0],m=new Ji({...d,root:h,camera:u});return u||(m.autoResize?m._frameOnResize=!0:Zi(m.camera,h,m.width/m.height)),l!==!1&&!m.lights.length&&m.camera.addChild(new yt),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,Zi(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,i=!1){let s=this._camera;if(s.getGlobalTransform(st,i),st.getInverse(st),je.copyFrom(e).applyAffineMatrix4(st),s.mode==="perspective"&&je.z>=0)return null;let o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=s.viewport,h=l*o,u=d*n;return!(h>0)||!(u>0)?(Ye("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(s.computeProjection(h/u,$t),je.applyMatrix4($t),jt.x=(a-this._anchor.x)*o+(je.x*.5+.5)*h,jt.y=(c-this._anchor.y)*n+(.5-je.y*.5)*u,this.getGlobalTransform(vc,i).apply(jt,r))}screenToRay(e,r=new kt,i=!1){let s=this._camera,o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=s.viewport,h=l*o,u=d*n;if(!(h>0)||!(u>0))return Ye("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(vc,i).applyInverse(e,jt);let m=(jt.x-(a-this._anchor.x)*o)/h*2-1,g=1-(jt.y-(c-this._anchor.y)*n)/u*2;return s.computeProjection(h/u,$t),$t.getInverse($t),je.set(m,g,_h).applyMatrix4($t),s.getGlobalTransform(st,i),s.mode==="perspective"?(st.extractPosition(r.origin),je.applyAffineMatrix4(st),r.direction.copyFrom(je).subtract(r.origin).normalize()):(je.z=0,je.applyAffineMatrix4(st,r.origin),r.direction.set(0,0,-1).transformDirection(st)),r}screenToWorld(e,r,i,s=!1){let o=this.screenToRay(e,xh,s);return typeof r=="number"?o.at(r,i):o.intersectPlane(r,i)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=Rr[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?gh[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?Ui:e instanceof Xe?wa:Ta;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof Xe||typeof e=="object"&&"skyColor"in e?e:Ue.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let i=0;i<e.length;i++){let s=e[i];if(!(!s._worldVisible||s.type==="ambient")){if(r>=32)return;if(r++,!!s.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let i=this._meshBatches[r],s=i.items;for(let o=0;o<s.length;o++)s[o]._batchDirty=!0;if(i._dirtyIndices){for(let o=0;o<s.length;o++)i._dirtyIndices[o]=o;i._dirtyCount=s.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,i=this._height,{x:s,y:o}=this._anchor;e.minX=-s*r,e.maxX=e.minX+r,e.minY=-o*i,e.maxY=e.minY+i}_attach(e,r=Wt(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let i=e._eventMode,s=i==="none"||!e._interactiveChildren||r===0?0:i==="static"||i==="dynamic"?2:r,o=e.children;for(let n=0;n<o.length;n++)this._attach(o[n],s);e instanceof dr?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof me?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof it&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&i!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let i=0;i<r.length;i++)this._detach(r[i]);if(e instanceof dr){let i=this._meshBatches.indexOf(e.batch);i>0&&(this._meshBatches.splice(i,1),this._meshBatchesDirtyId++)}else if(e instanceof me){let i=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(i,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof it){let i=this.lights.indexOf(e);i>-1&&this.lights.splice(i,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,i){let s=this.resolution==="inherit"?i:this.resolution,o=this._composite||s!==i;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:o,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):xc(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:Rr[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===W.NONE)continue;let l=this.passByBit[c.bit];if(c.camera){if(l)continue}else if(l&&!l.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===W.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?i:s}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof me&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),dt(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let i=this._morphedMeshes.items;for(let s=0;s<i.length;s++){let o=i[s]._morph;o._store?.freeSlot(o)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function bc(){rr.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),rr.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),rr.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),rr.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}St.add(Pn,In,zo,An);St.mixin(ee,Ka);St.mixin(ur,Wa);var yh=[{extension:{type:ze.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-XKDMQGZ6.js")},{extension:{type:ze.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-PY35VL2N.js")}];bc();St.add(...yh);var vh={gpu:`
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
`},bh={gpu:`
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
`},wh={gpu:`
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
`},Th={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},es=class wc extends hr{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new at({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new at({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new at({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:i,radius:s,levels:o,resolution:n,...a}={...wc.defaultOptions,...de(e)};super(a),this.levels=Math.max(1,Math.round(o)),this.resolution=n,this.threshold=r,this.intensity=i,this.radius=s}build(e,r){let i=e.sceneIsLinear?to(r.renderer):void 0,s=[];for(let o=0;o<this.levels;o++)s.push(e.createColor({resolution:this.resolution/2**o,format:i,label:`bloomLevel${o}`}));e.addPass(new rt({renderer:r.renderer,label:"bloom:bright",fragment:vh,uniforms:this._brightUniforms,reads:{color:r.input},writes:s[0]}));for(let o=1;o<this.levels;o++)e.addPass(new rt({renderer:r.renderer,label:`bloom:down${o}`,fragment:bh,reads:{color:s[o-1]},writes:s[o]}));for(let o=this.levels-2;o>=0;o--)e.addPass(new rt({renderer:r.renderer,label:`bloom:up${o}`,fragment:wh,uniforms:this._upUniforms,reads:{color:s[o+1]},writes:s[o],blendMode:"normal"}));e.addPass(new rt({renderer:r.renderer,label:"bloom:combine",fragment:Th,uniforms:this._combineUniforms,reads:{color:r.input,color2:s[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};function Ch(t=64){let e=document.createElement("canvas");e.width=e.height=t;let r=e.getContext("2d"),i=t/2,s=r.createRadialGradient(i,i,0,i,i,i);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=s,r.fillRect(0,0,t,t),ie.from(e)}var Tc={dust:{tint:[10129280,8221800,11773846],alpha:.42,size:[16,46],life:[1.4,2.6],speed:[.12,.45],up:[.08,.3],drag:1.6,rise:.05,blend:"normal"},spark:{tint:[16769712,16761466,16774104],alpha:.95,size:[3,9],life:[.45,1],speed:[.4,1.3],up:[-.2,.5],drag:2.4,rise:-.3,blend:"add"}},ti=class{constructor(e,r=1,i=160){this.layer=new bs,e.addChild(this.layer),this.tex=Ch(),this.list=[],this.max=i,this.seed=1234567}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}burst(e,r,i,s=.5){let o=Tc[e],n=()=>this.rnd(),a=([c,l])=>c+(l-c)*n();for(let c=0;c<i&&this.list.length<this.max;c++){let l=new Ds(this.tex);l.anchor.set(.5),l.tint=o.tint[Math.floor(n()*o.tint.length)],l.blendMode=o.blend,this.layer.addChild(l);let d=n()*Math.PI*2,h=a(o.speed)*(.6+s*.6);this.list.push({s:l,K:o,p:[r[0]+(n()-.5)*.12,r[1]+(n()-.2)*.05,r[2]+(n()-.5)*.1],v:[Math.cos(d)*h,a(o.up)*(.5+s),Math.sin(d)*h*.5],t:0,life:a(o.life),size:a(o.size)*(.7+s*.4)})}}update(e,r){this.list=this.list.filter(i=>{if(i.t+=e,i.t>i.life)return i.s.destroy(),!1;let s=Math.exp(-i.K.drag*e);i.v[0]*=s,i.v[2]*=s,i.v[1]=i.v[1]*s+i.K.rise*e;for(let l=0;l<3;l++)i.p[l]+=i.v[l]*e;let[o,n]=r(i.p),a=i.t/i.life;i.s.position.set(o,n);let c=i.K===Tc.dust?1+a*1.4:1-a*.5;return i.s.width=i.s.height=i.size*c,i.s.alpha=i.K.alpha*Math.min(1,i.t/.12)*(1-a)*(1-a*.3),!0})}};var Dh=`{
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
}`,Sh=`{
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
}`,Xt={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:Dh}},gpu:{fragment:{lobePostLighting:Sh}}},Ih={material:`{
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
  }`},Ph={material:`{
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
  }`},ot={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>",clipArt:"vec4<f32>",clipFade:"vec4<f32>",clipShade:"vec4<f32>"}},gl:{fragment:Ih},gpu:{fragment:Ph}};var Cc=(t,e)=>Math.max(-e,Math.min(e,t)),Dc=t=>t==="action"?15:50,Sc=(t,e)=>e?12:t==="card"?35:t==="action"?15:16,ri=class{constructor(){this.phi=0,this.v=0,this.k=0}step(e,r,i,s=1,o=0){let n=i==="action"?0:Cc(r,15*(1-o)),a=n-r;this.k<.001&&(this.phi=a,this.v=0);let c=Math.max(1,Math.ceil(e*120)),l=e/c,d=2*Math.PI*(i==="action"?2.2:1);for(let u=0;u<c;u++)this.v+=(d*d*(a-this.phi)-2*d*this.v)*l,this.phi+=this.v*l;let h=Cc(r+this.phi,i==="action"?15:25);return h!==r+this.phi&&(this.phi=h-r,this.v=0),this.k=s,this.rel=r+this.phi*s,this.phi*s}};var Rc=[],Qt=[],Yt={};function Ac(t){Rc=t.bones,Qt=t.summon_overlays?t.planes.flatMap(e=>[e,{id:`${e.id}_u`,over:e.id,eps:.002,fade:"out",bones:e.bones,rough:e.rough,field:e.field}]):t.planes,Yt=Object.fromEntries(Qt.map(e=>[e.id,e]))}function si(t,e,r,i,s){if(t.over)return si(Yt[t.over],e,r,i,s)+t.eps;if(t.parent){let u=Math.min(1,Math.hypot(e-t.pivot[0],r-t.pivot[1])/t.reach),m=u*u*(3-2*u);return si(Yt[t.parent],e,r,i,s)+t.eps+t.lift*m}let o=Bh(t,e,r)+t.relief*(i-(s.mean[t.id]??.5));if(!t.join)return o;let n=t.join,a=Math.min(1,Math.hypot(e-n.at[0],r-n.at[1])/n.reach),c=a*a*(3-2*a),l=n.to||"torso",d=Yt[l],h=d.z+n.off+d.relief*(i-(s.mean[l]??.5));return h+(o-h)*c}var ai=2,bt=7.3,oi=t=>(bt-t)/bt;function Bh(t,e,r){if(!t.root)return t.z;let i=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,s=Math.min(1,i),o=s*s*(3-2*s);return t.rootZ+(t.z-t.rootZ)*o}var vt=13,Ic=95,Pc=-.05;function Fc(t){let[e,r]=t.card,[i,s,o,n]=t.art_rect,a=ai/e,c=r*a,[l,d]=t.offset||[0,0];return{s:a,H:c,aw:o,ah:n,ox:l,oy:d,full:!!t.space,x:u=>(i+u-e/2)*a,y:u=>(r/2-s-u)*a,artRect:[(i-e/2)*a,(r/2-s)*a,o*a,n*a],win:t.window?h(t.window):[(i-e/2)*a,(r/2-s)*a,o*a,n*a],bgRect:t.bg_box?h(t.bg_box):[(i-e/2)*a,(r/2-s)*a,o*a,n*a]};function h([u,m,g,f]){return[(u-e/2)*a,(r/2-m)*a,(g-u)*a,(f-m)*a]}}function kh(t,e,r){let i=t.r,s=e.r,o=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=i[n*3]*s[a]+i[n*3+1]*s[3+a]+i[n*3+2]*s[6+a];for(let n=0;n<3;n++)r.t[n]=i[n*3]*e.t[0]+i[n*3+1]*e.t[1]+i[n*3+2]*e.t[2]+t.t[n];return r}var Bc=.1,Mh=.1,kc=.35,ii=t=>1-Bc*Math.tanh((1-Math.cos(t))/Bc),Mc=t=>Math.max(-kc,Math.min(kc,Math.sin(t)));function Rh(t,e){let r=t.p;t.wx=(r?r.wx:0)+t.rx,t.wy=(r?r.wy:0)+t.ry;let i=ii(t.wy)/(r?ii(r.wy):1),s=ii(t.wx)/(r?ii(r.wx):1),o=Math.cos(t.rz),n=Math.sin(t.rz),a=Mc(t.ry),c=-Mc(t.rx);return e[0]=o*i,e[1]=-n*s,e[2]=o*a-n*c,e[3]=n*i,e[4]=o*s,e[5]=n*a+o*c,e[6]=0,e[7]=0,e[8]=1,-Mh*Math.sin(t.rx)*t.reach}var ts=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),ni=class{constructor(e,r={mean:{}},i=()=>!0){this.bones=Rc.map(([s,o,n,a])=>{let c=Qt.find(g=>i(g.id)&&g.bones.includes(s))||Qt.find(g=>g.bones.includes(s)),[l,d]=n,[h,u]=a,m=c?si(c,l,d,r.mean[c.id]??r.mean.torso??.5,r):.05;return{id:s,parent:o,headPx:[l,d],tailPx:[h,u],pivot:[e.x(l)*oi(m),e.y(d)*oi(m),m],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:ts(),local:ts()}}),this.byId=Object.fromEntries(this.bones.map(s=>[s.id,s]));for(let s of this.bones)s.p=s.parent?this.byId[s.parent]:null;for(let s of this.bones){s.reach=0,s.wx=s.wy=0;for(let o of this.bones){let n=o;for(;n&&n!==s;)n=n.p;let a=e.y(o.tailPx[1])-e.y(s.headPx[1]);n&&Math.abs(a)>Math.abs(s.reach)&&(s.reach=a)}}for(let s of["root","body","chest"])this.byId[s]&&(this.byId[s].reach=Math.abs(this.byId[s].reach))}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=ts();for(let r of this.bones){let i=r.local,[s,o,n]=r.pivot,a=Rh(r,i.r);if(r.sc!==1)for(let c=0;c<9;c++)i.r[c]*=r.sc;i.t[0]=s+r.tx-(i.r[0]*s+i.r[1]*o+i.r[2]*n),i.t[1]=o+r.ty+a-(i.r[3]*s+i.r[4]*o+i.r[5]*n),i.t[2]=n+r.tz-(i.r[6]*s+i.r[7]*o+i.r[8]*n),r.p?(kh(r.p.world,i,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(i.r),r.world.t.set(i.t))}}};function Ah(t,e,r,i){let s=i[0]-r[0],o=i[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*s+(e-r[1])*o)/(s*s+o*o||1)));return Math.hypot(t-r[0]-n*s,e-r[1]-n*o)}var rs={bulge:.12,radius:130,gain:1.5};function Fh(t,e,r,{radius:i}){let n=Math.ceil(e/4)+2+1,a=Math.ceil(r/4)+2*1+1,c=new Float32Array(n*a),l=Math.SQRT2;for(let u=1;u<a-1;u++)for(let m=1;m<n-1;m++){let g=(m-1)*4,f=(u-1)*4;c[u*n+m]=g<e&&f<r&&t[f*e+g]>40?1e6:0}let d=(u,m)=>c[m*n+u];for(let u=1;u<a-1;u++)for(let m=1;m<n-1;m++)c[u*n+m]=Math.min(d(m,u),d(m-1,u)+1,d(m,u-1)+1,d(m-1,u-1)+l,d(m+1,u-1)+l);for(let u=a-2;u>0;u--)for(let m=n-2;m>0;m--)c[u*n+m]=Math.min(d(m,u),d(m+1,u)+1,d(m,u+1)+1,d(m+1,u+1)+l,d(m-1,u+1)+l);for(let u=0;u<c.length;u++){let m=Math.min(1,c[u]*4/i);c[u]=Math.sqrt(1-(1-m)*(1-m))}let h=Lc(c,n,a,Math.max(1,Math.round(i/4/8)));return(u,m)=>{let g=Math.max(0,Math.min(n-1.001,u/4+1)),f=Math.max(0,Math.min(a-1.001,m/4+1)),w=Math.floor(g),x=Math.floor(f),y=g-w,v=f-x,T=x*n+w;return(h[T]*(1-y)+h[T+1]*y)*(1-v)+(h[T+n]*(1-y)+h[T+n+1]*y)*v}}function is(t,e,r,i,s,o,n){let[a,c,l,d]=e,h=l-a,u=d-c,m=Math.ceil(h/vt),g=Math.ceil(u/vt),f=new Uint8Array(m*g);for(let O=0;O<g;O++)for(let N=0;N<m;N++){let q=0;for(let Q=O*vt;Q<Math.min(u,(O+1)*vt)&&!q;Q+=2)for(let te=N*vt;te<Math.min(h,(N+1)*vt);te+=2)if(r[Q*h+te]>40){q=1;break}f[O*m+N]=q}let w=new Uint8Array(m*g);for(let O=0;O<g;O++)for(let N=0;N<m;N++){let q=0;for(let Q=-1;Q<=1;Q++)for(let te=-1;te<=1;te++){let ce=N+te,ue=O+Q;ce>=0&&ue>=0&&ce<m&&ue<g&&f[ue*m+ce]&&(q=1)}w[O*m+N]=q}let x=new Int32Array((m+1)*(g+1)).fill(-1),y=0;for(let O=0;O<g;O++)for(let N=0;N<m;N++)if(w[O*m+N])for(let[q,Q]of[[N,O],[N+1,O],[N,O+1],[N+1,O+1]])x[Q*(m+1)+q]<0&&(x[Q*(m+1)+q]=y++);let v=new Float32Array(y*3),T=new Float32Array(y*3),C=new Float32Array(y*2),D=new Float32Array(y),F=t.field&&n.fields?.[t.field]||n.field,A=F?F.bones.map(O=>o.byId[O]):t.bones.map(O=>o.byId[O]),_=Math.min(F?4:3,A.length),S=new Uint8Array(y*_),M=new Float32Array(y*_),E=(O,N)=>i[Math.min(u-1,Math.max(0,Math.round(N)))*h+Math.min(h-1,Math.max(0,Math.round(O)))]/255,L=(O,N)=>si(t,a+O-s.ox,c+N-s.oy,E(O,N),n),Y=n.volume??rs,be=(Yt[t.over]??Yt[t.parent]??t).relief??.14;if(n.vol??={},Y.bulge&&!t.over){let O=Fh(r,h,u,Y);n.vol[t.id]=(N,q)=>O(N-a,q-c)}let z=Y.bulge?n.vol[t.over||t.id]:null,V=n.mean[t.over||t.id]??.5,ge=(O,N)=>{if(!z)return 0;let q=z(a+O,c+N);return Y.bulge*(q-.6)+(Y.gain-1)*be*(E(O,N)-V)*q};for(let O=0;O<=g;O++)for(let N=0;N<=m;N++){let q=x[O*(m+1)+N];if(q<0)continue;let Q=Math.min(h,N*vt),te=Math.min(u,O*vt),ce=a+Q-s.ox,ue=c+te-s.oy,Ve=s.full?Ic:Math.min(ce,ue,s.aw-ce,s.ah-ue),Be=Math.max(0,Math.min(1,Ve/Ic)),He=Be*Be*(3-2*Be),we=L(Q,te)+ge(Q,te);we=Math.min(we,Pc+(we-Pc)*He),v[q*3]=s.x(ce)*oi(we),v[q*3+1]=s.y(ue)*oi(we),v[q*3+2]=we,D[q]=1-He,C[q*2]=Q/h,C[q*2+1]=te/u;let Me=6,Ie=(L(Q+Me,te)-L(Q-Me,te))/(2*Me*s.s),nt=-(L(Q,te+Me)-L(Q,te-Me))/(2*Me*s.s),_e=1/Math.hypot(Ie,nt,1);if(T[q*3]=-Ie*_e,T[q*3+1]=-nt*_e,T[q*3+2]=_e,F){let G=F.sample(ce,ue);for(let le=0;le<_;le++)S[q*_+le]=G[le][0],M[q*_+le]=G[le][1];continue}let De=A.map((G,le)=>[le,Math.pow(1/(Ah(ce,ue,G.headPx,G.tailPx)+35),4)]);if(t.join){let G=t.join,le=Math.min(1,Math.hypot(ce-G.at[0],ue-G.at[1])/G.reach),Tt=le*le*(3-2*le),Rt=De.reduce((re,Ct)=>re+Ct[1],0);for(let re of De)re[1]=re[1]/Rt*Tt;De[0][1]+=1-Tt}De.sort((G,le)=>le[1]-G[1]);let k=0;for(let G=0;G<_;G++)k+=De[G][1];for(let G=0;G<_;G++)S[q*_+G]=De[G][0],M[q*_+G]=De[G][1]/k}let Se=[];for(let O=0;O<g;O++)for(let N=0;N<m;N++)if(w[O*m+N]){let q=x[O*(m+1)+N],Q=x[O*(m+1)+N+1],te=x[(O+1)*(m+1)+N],ce=x[(O+1)*(m+1)+N+1];Se.push(q,te,Q,Q,te,ce)}return{rest:v,nrm:T,uvs:C,pin:D,wIdx:S,wVal:M,K:_,bones:A,indices:new Uint32Array(Se),count:y}}function Ec(t,e,r){let{rest:i,nrm:s,pin:o,wIdx:n,wVal:a,K:c,bones:l,count:d}=t;for(let h=0;h<d;h++){let u=i[h*3],m=i[h*3+1],g=i[h*3+2],f=s[h*3],w=s[h*3+1],x=s[h*3+2],y=0,v=0,T=0,C=0,D=0,F=0;for(let S=0;S<c;S++){let M=a[h*c+S];if(M<.001)continue;let E=l[n[h*c+S]].world,L=E.r,Y=E.t;y+=M*(L[0]*u+L[1]*m+L[2]*g+Y[0]),v+=M*(L[3]*u+L[4]*m+L[5]*g+Y[1]),T+=M*(L[6]*u+L[7]*m+L[8]*g+Y[2]),C+=M*(L[0]*f+L[1]*w+L[2]*x),D+=M*(L[3]*f+L[4]*w+L[5]*x),F+=M*(L[6]*f+L[7]*w+L[8]*x)}let A=o[h];if(A>0){let S=Math.min(1,A*2.5);y+=(u-y)*A,v+=(m-v)*A,T+=(g-T)*S,C+=(f-C)*A,D+=(w-D)*A,F+=(x-F)*A}let _=1/(Math.hypot(C,D,F)||1);e[h*3]=y,e[h*3+1]=v,e[h*3+2]=T,r[h*3]=C*_,r[h*3+1]=D*_,r[h*3+2]=F*_}}function Eh(t,e,r){let i=!1;for(let s=0,o=r.length-1;s<r.length;o=s++){let[n,a]=r[s],[c,l]=r[o];a>e!=l>e&&t<(c-n)*(e-a)/(l-a)+n&&(i=!i)}return i}function Lc(t,e,r,i){let s=Float32Array.from(t),o=new Float32Array(e*r);if(i<1)return s;for(let n=0;n<3;n++){for(let a=0;a<r;a++){let c=a*e,l=0;for(let d=-i;d<=i;d++)l+=s[c+Math.min(e-1,Math.max(0,d))];for(let d=0;d<e;d++)o[c+d]=l/(2*i+1),l+=s[c+Math.min(e-1,d+i+1)]-s[c+Math.max(0,d-i)]}for(let a=0;a<e;a++){let c=0;for(let l=-i;l<=i;l++)c+=o[Math.min(r-1,Math.max(0,l))*e+a];for(let l=0;l<r;l++)s[l*e+a]=c/(2*i+1),c+=o[Math.min(r-1,l+i+1)*e+a]-o[Math.max(0,l-i)*e+a]}}return s}function ss(t,e){let r=t.cell||4,[i,s]=e.space||e.art,[o,n]=e.offset||[0,0],a=Math.ceil(i/r),c=Math.ceil(s/r),l=new Int16Array(a*c).fill(-1),d=[t.default||"body"],h=t.regions.map(f=>{d.includes(f.bone)||d.push(f.bone);let w=f.poly.map(y=>y[0]),x=f.poly.map(y=>y[1]);return{...f,k:d.indexOf(f.bone),bb:[Math.min(...w),Math.min(...x),Math.max(...w),Math.max(...x)]}});for(let f=0;f<c;f++)for(let w=0;w<a;w++){let x=(w+.5)*r-o,y=(f+.5)*r-n;for(let v of h)if(!(x<v.bb[0]||x>v.bb[2]||y<v.bb[1]||y>v.bb[3])&&Eh(x,y,v.poly)){l[f*a+w]=v.k;break}}let u=f=>f===0?t.default_blend??40:Math.max(...h.filter(w=>w.k===f).map(w=>w.blend??40)),m=d.map((f,w)=>{let x=new Float32Array(a*c);for(let y=0;y<x.length;y++)x[y]=l[y]===w||w===0&&l[y]<0?1:0;return Lc(x,a,c,Math.round(u(w)/r/1.7))}),g=(f,w,x)=>{let y=Math.min(a-1.001,Math.max(0,(w+o)/r-.5)),v=Math.min(c-1.001,Math.max(0,(x+n)/r-.5)),T=Math.floor(y),C=Math.floor(v),D=y-T,F=v-C,A=C*a+T;return(f[A]*(1-D)+f[A+1]*D)*(1-F)+(f[A+a]*(1-D)+f[A+a+1]*D)*F};return{bones:d,label:l,gw:a,gh:c,cell:r,sample(f,w){let x=m.map((v,T)=>[T,g(v,f,w)]).sort((v,T)=>T[1]-v[1]).slice(0,4);for(let v of x)v[1]<.02&&(v[1]=0);let y=x.reduce((v,T)=>v+T[1],0)||1;return x[0][1]===0?[[0,1],[0,0],[0,0],[0,0]]:x.map(([v,T])=>[v,T/y]).concat([[0,0],[0,0],[0,0]]).slice(0,4)}}}var fe=new URLSearchParams(location.search),fr=location.hash.slice(1)||fe.get("card")||"blue-eyes-white-dragon",Lh=`../../cards/pixi3d/${fr}.json`;addEventListener("hashchange",()=>location.reload());var as=`../../cards/jobs/${fr}/`,wt=`${as}layers/pixi3d/`,os=fe.has("capture"),ci=fe.get("mode")||"",Oc=fe.has("embed"),ve=.6,Ge=Math.PI/180,mr=Number(new URLSearchParams(location.search).get("self"))||.1,Oh={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function li(t){return new Promise((e,r)=>{let i=new Image;i.onload=()=>{let s=document.createElement("canvas");s.width=i.width,s.height=i.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0);let n=o.getImageData(0,0,i.width,i.height).data;e({w:i.width,h:i.height,d:n})},i.onerror=()=>r(new Error("load "+t)),i.src=t})}var ns=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let i=0;i<r.length;i++)r[i]=t.d[i*4+e];return r};function Vh({data:t,width:e,height:r}){let i=new Int32Array(e*r),s=[0],o=[];for(let a=0;a<i.length;a++){if(i[a]||t[a*4+3]<=8)continue;let c=s.length;for(s.push(0),i[a]=c,o.push(a);o.length;){let l=o.pop(),d=l%e;s[c]++;for(let[h,u]of[[l-1,d>0],[l+1,d<e-1],[l-e,l>=e],[l+e,l<i.length-e]])u&&!i[h]&&t[h*4+3]>8&&(i[h]=c,o.push(h))}}let n=s.reduce((a,c)=>a+c,0)*.02;for(let a=0;a<i.length;a++)(i[a]===0||s[i[a]]<n)&&(t[a*4+3]=0)}async function Nh(){let t=document.getElementById("stage"),e=await fetch(wt+"layers.json").then(p=>{if(!p.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return p.json()}),i=(await fetch(Lh).then(p=>{if(!p.ok)throw new Error("\u7F3A\u5C11\u914D\u7F6E\uFF1Acards/pixi3d/"+fr+".json");return p.json()})).viewer,s=ci==="climb"&&i.climb?.fields?i.climb.fields:null;if(s)for(let p of i.planes)s[p.id]&&(p.field=p.id);Ac(i),i.title&&(document.title=`${i.title} \xB7 PixiJS 3D`),document.querySelector(".bar a")?.setAttribute("href",`../#${fr}`);let o=fe.get("window")==="0"&&e.window;o&&(delete e.window,delete e.bg_box);let n=Fc(e),a=Number(fe.get("dpr"))||Math.min(2,devicePixelRatio||1),c=new Bs;await c.init({preference:fe.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:a,autoDensity:!0,autoStart:!os}),t.appendChild(c.canvas),document.body.dataset.renderer=c.renderer.name;let l=new es({intensity:.7,radius:.55}),d=new ur({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[l],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});c.stage.addChild(d);let h=new ti(c.stage,a),u=d.camera,m=Number(fe.get("fitar"))||(ci==="climb"&&i.climb?i.climb.fit_ar:i.fit_ar)||.9,g=p=>{let b=t.clientWidth/Math.max(1,t.clientHeight);return b>=m?p:2*Math.atan(Math.tan(p*Ge/2)*m/b)/Ge};u.fov=g(28),u.position.set(0,0,bt),u.lookAt({x:0,y:0,z:0});let f={x:0,y:0,z:0},w={y:1.1,back:-.5,look:.12,fov:2},x=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),y=new yt({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});y.position.set(-2.6,3.4,6),y.lookAt({x:0,y:0,z:0});let v=new yt({color:10467583,intensity:1.3});v.position.set(5,1.5,1.2),v.lookAt({x:0,y:0,z:0}),d.root.addChild(y,v);let T=new ee;d.root.addChild(T);let C=new ee;T.addChild(C);let D=new ee,F=new ee,A=p=>Ms.load(p),_=(fe.get("finish")||"secret")==="secret",[S,M,E,L]=await Promise.all([o?"face_artrect.png":"face.png","../fx.png",e.window?"bg.png":"../background.png","bg_n.png"].map(p=>A(wt+p))),Y=new Pe({baseColorTexture:S,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[Xt]});Y.textures.foilMask=M,Y.data.foilMix=[1,1,.35,n.H/ai];let be=new me({geometry:new lr({width:ai,height:n.H,flipV:!0}),material:Y,castShadow:!1});C.addChild(be);let[z,V,ge,Se]=n.win,O=z+ge/2,N=V-Se/2,[q,Q,te,ce]=n.bgRect,ue=new Pe({baseColor:2763318,roughness:.85,metallic:0,extraBits:[ot]}),Ve=[],Be=[],He=(p,b,I,R)=>C.addChild(new me({geometry:new lr({width:p,height:b}),material:ue,position:I,rotation:R,castShadow:!1}));if(i.window_walls==="background"){let p=new Pe({baseColorTexture:E,roughness:.8,doubleSided:!0,emissive:{texture:E,color:16777215,strength:.5},extraBits:[ot]}),b=.015,I=V-Se,R=z+ge,B=(j,K,$)=>Be.push(C.addChild(new me({castShadow:!1,material:p,geometry:new ae({positions:Float32Array.from(j.flat()),normals:Float32Array.from([$,$,$,$].flat()),uvs:Float32Array.from(K.flat()),indices:new Uint32Array([0,1,2,0,2,3])})})));B([[z,V,0],[z,V,-ve],[z,I,-ve],[z,I,0]],[[b,0],[0,0],[0,1],[b,1]],[1,0,0]),B([[R,V,0],[R,I,0],[R,I,-ve],[R,V,-ve]],[[1-b,0],[1-b,1],[1,1],[1,0]],[-1,0,0]),B([[z,V,0],[R,V,0],[R,V,-ve],[z,V,-ve]],[[0,b],[1,b],[1,0],[0,0]],[0,-1,0]),B([[z,I,0],[z,I,-ve],[R,I,-ve],[R,I,0]],[[0,1-b],[0,1],[1,1],[1,1-b]],[0,1,0]),Ve.push(p)}else He(ve,Se,{x:z,y:N,z:-ve/2},{x:0,y:Math.PI/2,z:0}),He(ve,Se,{x:z+ge,y:N,z:-ve/2},{x:0,y:-Math.PI/2,z:0}),He(ge,ve,{x:O,y:V,z:-ve/2},{x:Math.PI/2,y:0,z:0}),He(ge,ve,{x:O,y:V-Se,z:-ve/2},{x:-Math.PI/2,y:0,z:0});let we=new Pe({baseColorTexture:E,normalTexture:L,roughness:.75,emissive:{texture:E,color:16777215,strength:.5},extraBits:[Xt,ot]});we.data.foilMix=[.34,.33,.33,ce/te];let Me=new me({geometry:new lr({width:te,height:ce,flipV:!0}),material:we,position:{x:q+te/2,y:Q-ce/2,z:-ve},castShadow:!1});C.addChild(Me),Be.push(Me),C.addChild(F),F.addChild(D);let Ie={mean:Object.fromEntries(e.planes.map(p=>[p.id,p.depth_mean]))};if(Ie.volume={...rs,...i.volume,...fe.has("volume")?{bulge:Number(fe.get("volume")),gain:Number(fe.get("volume"))?1.5:1}:{}},i.weights&&(Ie.field=ss(i.weights,e)),i.weights&&s){Ie.fields={};for(let[p,b]of Object.entries(s)){let I=i.weights.regions.filter(R=>(b.keep?b.keep.includes(R.bone):!0)&&!(b.drop||[]).includes(R.bone)).map(R=>b.as?.[R.bone]?{...R,bone:b.as[R.bone]}:R);Ie.fields[p]=ss({...i.weights,default:b.default??i.weights.default,default_blend:b.default_blend??i.weights.default_blend,regions:I},e)}}let nt=p=>e.planes.some(b=>b.id===p),_e=new ni(n,Ie,nt),De=Number(fe.get("seed"))||Math.random()*1e9|0,k,G=ci==="climb"&&i.motion==="giant"&&!!i.climb;if(G){let[{configure:p},{Climb:b,configure:I}]=await Promise.all([import("./giant-3HCPCQ6C.js"),import("./climb-A7IJMOA5.js")]);p(i),I(i),k=new b(_e,De,n)}else if(i.motion==="giant"){let{Giant:p,configure:b}=await import("./giant-3HCPCQ6C.js");b(i),k=new p(_e,De)}else xo(i),k=new yo(_e,De);let le=i.eye?.plane??"neck",Tt=i.eye?.color??[1.6,.45,1.8],Rt=new Set(i.cross_shadow||[]),re=[],Ct=new Pe({alphaMode:"mask",alpha:0,doubleSided:!0});for(let p of Qt){let b=e.planes.find(Z=>Z.id===p.id);if(!b)continue;let[I,R,B,j]=await Promise.all([A(`${wt}${p.id}.png`),A(`${wt}${p.id}_n.png`),li(`${wt}${p.id}.png`),li(`${wt}${p.id}_d.png`)]),K=ci==="climb"&&i.climb?.erase?.[p.over||p.id];if(K){let[Z,Ae]=e.offset||[0,0],[Ft,Ne]=b.box,Fe=document.createElement("canvas");Fe.width=B.w,Fe.height=B.h;let xe=Fe.getContext("2d");xe.putImageData(new ImageData(new Uint8ClampedArray(B.d),B.w,B.h),0,0),xe.globalCompositeOperation="destination-out";for(let Jt of i.weights.regions)K.includes(Jt.bone)&&(xe.beginPath(),Jt.poly.forEach(([Et,er],qe)=>(qe?xe.lineTo:xe.moveTo).call(xe,Et+Z-Ft,er+Ae-Ne)),xe.closePath(),xe.fill());let Ee=xe.getImageData(0,0,B.w,B.h);Vh(Ee),xe.putImageData(Ee,0,0),B={w:B.w,h:B.h,d:Ee.data},I=ie.from(Fe)}let $=is(p,b.box,ns(B,3),ns(j,0),n,_e,Ie),X=new ae({positions:Float32Array.from($.rest),normals:Float32Array.from($.nrm),uvs:$.uvs,indices:$.indices,dynamic:!0,quantizeNormals:!1}),P=p.id===le||p.over===le,U=new Pe({baseColorTexture:I,normalTexture:R,normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:p.rough,metallic:.1,emissive:{texture:I,color:16777215,strength:mr},extraBits:P?[Xt,ot,Oh]:[Xt,ot]}),se=new me({geometry:X,material:Ct,castShadow:!p.over,receiveShadow:!1});if(p.over||D.addChild(se),U.data.foilMix=[.34,.33,.33,1],P&&e.eye){let[Z,Ae,Ft]=e.eye,[Ne,Fe,xe,Ee]=b.box;U.data.eye=[(Z-Ne)/(xe-Ne),(Ae-Fe)/(Ee-Fe),Ft/(xe-Ne),0],U.data.eyeColor=[...Tt,(Ee-Fe)/(xe-Ne)]}let he=new me({geometry:X,material:U,castShadow:!1,receiveShadow:!0});i.summon_overlays&&(he.position.z=re.length*5e-4,se.position.z=he.position.z),D.addChild(he),re.push({p,pl:$,geometry:X,mat:U,mesh:he,caster:se})}let cs=[];if(G){let p=i.climb.shaft_depth??3.8,b=z+ge,I=V-Se,R=ge,B=.012,j=new Pe({baseColorTexture:E,roughness:.85,doubleSided:!0,emissive:{texture:E,color:16777215,strength:.5},extraBits:[ot]}),K=new Pe({baseColor:328968,roughness:1,extraBits:[ot]}),$=(P,U,se,he=j)=>{let Z=new me({castShadow:!1,material:he,visible:!1,geometry:new ae({positions:Float32Array.from(P.flat()),normals:Float32Array.from([se,se,se,se].flat()),uvs:Float32Array.from(U.flat()),indices:new Uint32Array([0,1,2,0,2,3])})});C.addChild(Z),cs.push(Z)},X=-R;$([[z,V,0],[b,V,0],[b,V,X],[z,V,X]],[[0,0],[1,0],[1,1],[0,1]],[0,-1,0]),$([[z,V,X],[b,V,X],[b,V,-p],[z,V,-p]],[[0,1-B],[1,1-B],[1,1],[0,1]],[0,-1,0]),$([[z,I,0],[z,V,0],[z,V,X],[z,I,X]],[[0,0],[B,0],[B,1],[0,1]],[1,0,0]),$([[z,I,X],[z,V,X],[z,V,-p],[z,I,-p]],[[0,1-B],[B,1-B],[B,1],[0,1]],[1,0,0]),$([[b,V,0],[b,I,0],[b,I,X],[b,V,X]],[[1-B,0],[1,0],[1,1],[1-B,1]],[-1,0,0]),$([[b,V,X],[b,I,X],[b,I,-p],[b,V,-p]],[[1-B,1-B],[1,1-B],[1,1],[1-B,1]],[-1,0,0]),$([[z,I,0],[z,I,-p],[b,I,-p],[b,I,0]],[[0,1-B],[0,1],[1,1],[1,1-B]],[0,1,0]),$([[z,I,-p],[z,V,-p],[b,V,-p],[b,I,-p]],[[0,0],[0,1],[1,1],[1,0]],[0,0,1],K),Ve.push(j,K),window.__shaftMat=j}let ke=null;if(i.print_ring&&e.bg_box&&e.window&&fe.get("print")!=="0")try{let p=`${as}layers/window/`,[b,I,R,B]=await Promise.all([A(p+"monster.png"),li(p+"monster.png"),li(`${wt}torso_d.png`),new Promise((qe,Lt)=>{let Ot=new Image;Ot.onload=()=>qe(Ot),Ot.onerror=Lt,Ot.src=`${wt}torso_n.png`})]),[j,K]=e.card,[$,X]=e.art_rect,[P,U]=e.offset||[0,0],[se,he]=e.bg_box,Z=[se-$+P,he-X+U,se-$+P+I.w,he-X+U+I.h],Ae=e.planes.find(qe=>qe.id==="torso").box,Ft=new Uint8Array(I.w*I.h);for(let qe=0;qe<I.h;qe++)for(let Lt=0;Lt<I.w;Lt++){let Ot=Math.min(R.w-1,Math.max(0,Z[0]+Lt-Ae[0])),qc=Math.min(R.h-1,Math.max(0,Z[1]+qe-Ae[1]));Ft[qe*I.w+Lt]=R.d[(qc*R.w+Ot)*4]}let Ne=document.createElement("canvas");Ne.width=I.w,Ne.height=I.h;let Fe=Ne.getContext("2d");Fe.fillStyle="rgb(128,128,255)",Fe.fillRect(0,0,I.w,I.h),Fe.drawImage(B,Ae[0]-Z[0],Ae[1]-Z[1]);let xe={id:"print",over:"torso",eps:0,bones:[],rough:.4},Ee=is(xe,Z,ns(I,3),Ft,n,_e,Ie),Jt=new ae({positions:Float32Array.from(Ee.rest),normals:Float32Array.from(Ee.nrm),uvs:Ee.uvs,indices:Ee.indices,dynamic:!0,quantizeNormals:!1}),Et=new Pe({baseColorTexture:b,normalTexture:ie.from(Ne),normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:.4,metallic:.1,emissive:{texture:b,color:16777215,strength:mr},extraBits:[Xt,ot]});Et.data.foilMix=[.34,.33,.33,1],Et.data.foil=0;let er=new me({geometry:Jt,material:Et,castShadow:!1,receiveShadow:!0});er.position.z=(re.length+1)*5e-4,D.addChild(er),ke={p:xe,pl:Ee,geometry:Jt,mat:Et,mesh:er}}catch(p){console.warn("print ring unavailable:",p.message)}if(window.__verts=re.reduce((p,b)=>p+b.pl.count,0),fe.has("nomonster"))for(let p of re)p.mesh.visible=p.caster.visible=!1;let ls=fe.get("only")?.split(","),hs=p=>!ls||ls.includes(p.p.over||p.p.id);for(let p of re)hs(p)||(p.mesh.visible=!1);let Vc=re.filter(p=>p.p.id===le||p.p.over===le).map(p=>p.mat),Nc=[ue,we,...Ve,...re.map(p=>p.mat),...ke?[ke.mat]:[]],ds=[z,V,z+ge,V-Se],[us,ms,zc,Uc]=n.artRect,fs=[us,ms,us+zc,ms-Uc],hi=mr,Dt=1,di=!0,ui=0,Gc=()=>{let p=C.getGlobalTransform?C.getGlobalTransform():C.worldTransform,b=p.elements??p.data??p,I=[b[0],b[1],b[2],0],R=[b[4],b[5],b[6],0],B=[b[8],b[9],b[10],0],j=u.position,K=[I[0]*j.x+I[1]*j.y+I[2]*j.z,R[0]*j.x+R[1]*j.y+R[2]*j.z,B[0]*j.x+B[1]*j.y+B[2]*j.z,0],$=k.shade?[...k.shade,1]:[1,0,1,0];for(let P of Nc)P.data.clipR0=I,P.data.clipR1=R,P.data.clipR2=B,P.data.clipCam=K,P.data.clipWin=ds,P.data.clipArt=fs,P.data.clipShade=$;let X=ke&&Dt>.999?1:0;for(let P of re)P.mat.data.clipFade=[0,X,ui,0];ke&&(ke.mat.data.clipFade=[0,2,ui,0],ke.mat.data.baseColor=[1,1,1,Dt],ke.mat.emissive&&(ke.mat.emissive.strength=mr*Dt),ke.mesh.visible=di&&Dt>.002)},ps=p=>{Y.data.foil=p?.75:0,we.data.foil=p?.55:0;for(let b of re)b.mat.data.foil=0;document.querySelectorAll("[data-finish]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.finish==="secret"===p)))};if(ps(_),document.querySelectorAll("[data-finish]").forEach(p=>p.addEventListener("click",()=>ps(p.dataset.finish==="secret"))),fe.get("spine")==="1")try{let{createSpineDriver:p}=await import(new URL("../src/spine-driver.js",import.meta.url).href);k.spine=await p(as,fr,n,k),document.body.dataset.spine="1"}catch(p){console.warn("Spine unavailable, own skeleton only:",p.message),document.body.dataset.spine="missing"}let H={x:0,y:0,tx:0,ty:0},Zt=fe.get("pose")?.split(",").map(Number),pr=-1e9,Re={on:!1,x:0,y:0,moved:0},gr=new ri,gs=()=>G?{rest:"card",climb:"action",out:"stand"}[k.phase]:k.plan?.name==="summon"||k.plan?.name==="recall"?"action":k.mode==="out"?"stand":"card",mi=()=>{let p=gs(),b=Dc(p),I=Sc(p,k.tilt>.1);H.ty=Math.max(-b,Math.min(b,H.ty)),H.tx=Math.max(-I,Math.min(I,H.tx))};t.addEventListener("pointerdown",p=>{G&&(Re.on=!0,Re.x=p.clientX,Re.y=p.clientY,Re.moved=0,t.setPointerCapture?.(p.pointerId))}),t.addEventListener("pointerup",()=>{Re.on=!1}),t.addEventListener("pointermove",p=>{let b=t.getBoundingClientRect(),I=(p.clientX-b.left)/b.width*2-1,R=(p.clientY-b.top)/b.height*2-1;if(G){if(!Re.on)return;let B=p.clientX-Re.x,j=p.clientY-Re.y;Re.x=p.clientX,Re.y=p.clientY,Re.moved+=Math.abs(B)+Math.abs(j),H.ty+=B*.25,H.tx+=j*.2,mi(),pr=performance.now()+4e3;return}H.ty=I*24,H.tx=R*16,pr=performance.now(),k.pointer=[I,R]}),t.addEventListener("pointerleave",()=>{k.pointer=null}),t.addEventListener("click",()=>{G&&Re.moved>6||k.poke()});let _s=window.__prof={ms:0,verts:0},fi=(p,b)=>{let I=performance.now();if(!Zt&&!os&&b-pr>2500){let P=(k.camK!=null?1-.55*k.camK:1)*(G?.5:1);H.tx=Math.sin(b/1500)*8*P,H.ty=Math.sin(b/2100)*18*P}Zt||mi();let R=1-Math.exp(-p*7);H.x+=(H.tx-H.x)*R,H.y+=(H.ty-H.y)*R;let B=gs();if(G)k.yaw=gr.step(p,H.y,B,k.shaft?1:0,k.faceOn||0)*Ge,T.rotation.set(0,H.y*Ge,0),C.rotation.set(-(k.tilt||0)+H.x*Ge,0,0),k.lean=(k.tilt||0)-H.x*Ge;else{let P=x((k.P[2]-.08)/.35),U=gr.step(p,H.y,B,P,k.faceOn||0)*Ge,[se,,he]=k.P;C.rotation.set(H.x*Ge,H.y*Ge,0),F.position.set(se,0,he),F.rotation.set(0,U,0),D.position.set(-se,0,-he)}if(k.spine?.update(p),k.step(p),B==="stand"&&(_e.byId.root.rz+=Math.max(-.03,Math.min(.03,gr.v*-6e-4))),_e.update(),G){let P=k.box;F.position.set(0,P.foot,0),F.rotation.set(P.rx,0,0),D.rotation.set(0,P.yaw,0),D.position.set(-P.z0*Math.sin(P.yaw),-P.depth,-P.z0*Math.cos(P.yaw));for(let U of Be)U.visible=!k.shaft;for(let U of cs)U.visible=!!k.shaft;window.__shaftMat&&(window.__shaftMat.emissive.strength=.5+(k.flashOut??0)*2.2)}for(let P of ke&&ke.mesh.visible?[...re,ke]:re)Ec(P.pl,P.geometry.positions,P.geometry.normals),P.geometry.attributes.aPosition.buffer.update(),P.geometry.attributes.aNormal.buffer.update();let j=k.ringK??(k.mode==="in"&&!k.plan?1:0);Dt=k.ringK!=null?j:Dt+(j-Dt)*Math.min(1,p*6),_s.ms+=(performance.now()-I-_s.ms)*.05;for(let P of Vc){let U=P.data.eye;U&&(P.data.eye=[U[0],U[1],U[2],.4+k.glow*3.2])}let K=k.P[2]>.03&&k.P[2]<.45;for(let P of re)Rt.has(P.p.id)&&(P.caster.castShadow=!K);for(let P of re)if(P.p.fade==="out"){if(fe.get("relit")==="0"){P.mesh.visible=!1;continue}let[U,se]=i.summon_fade||[.15,.55],he=Math.max(0,Math.min(1,(k.P[2]-U)/(se-U))),Z=k.fadeK??he*he*(3-2*he);P.mat.data.baseColor=[1,1,1,Z],P.mat.emissive&&(P.mat.emissive.strength=hi*Z),P.mesh.visible=di&&hs(P)&&Z>.002}let $=k.flashOut??k.flash;if(we.emissive&&(we.emissive.strength=.5+$*1.4),l.intensity=.7+$*.5,k.view){let P=k.view,U=At(P.target),se=P.pitch*Ge;f.x=U[0],f.y=U[1],f.z=U[2],u.position.set(U[0]+k.shake.x*.03,U[1]+P.dist*Math.sin(se)+k.shake.y*.03,U[2]+P.dist*Math.cos(se)),u.lookAt(f),u.fov=g(P.fov-2.2*(k.fovKick||0)),C.position.set(0,0,-.02*k.jolt)}else if(k.camK==null)u.position.set(k.shake.x*.03,k.shake.y*.03,bt),u.fov=g(28);else{let P=x(k.camK);u.position.set(k.shake.x*.03,k.shake.y*.03-w.y*P,bt-w.back*P),f.y=w.look*P,f.x=0,f.z=0,u.lookAt(f),u.fov=g(28+w.fov*P-2.2*k.fovKick),C.position.y=-.025*k.jolt}Gc();{let P=[-1.1,-1.5,-.2],U=[1.1,1.5,.2];for(let se of _e.bones){let he=At(vo(se.world,se.pivot),D);for(let Z=0;Z<3;Z++)P[Z]=Math.min(P[Z],he[Z]-.55),U[Z]=Math.max(U[Z],he[Z]+.55)}y.shadow.bounds=new pe({x:P[0],y:P[1],z:P[2]},{x:U[0],y:U[1],z:U[2]})}if(k.events?.length)for(let P of k.events.splice(0))Hc(P);h.update(p,pi);let X=k.t;y.position.set(-2.6+Math.sin(X*.23)*1.2,3.4+Math.cos(X*.17)*.6,6),y.lookAt({x:0,y:0,z:0})};Zt&&(H.x=H.tx=Zt[0],H.y=H.ty=Zt[1]);function xs(p,b,I){if(!p)return[n.x(b),n.y(I),.01];let R=_e.byId[p],B=R.pivot[2],j=(bt-B)/bt,K=R.world,$=[n.x(b)*j,n.y(I)*j,B];return[0,1,2].map(X=>K.r[X*3]*$[0]+K.r[X*3+1]*$[1]+K.r[X*3+2]*$[2]+K.t[X])}function At(p,b=C){let I=b.getGlobalTransform?b.getGlobalTransform():b.worldTransform,R=I.elements??I.data??I;return[0,1,2].map(B=>R[B]*p[0]+R[4+B]*p[1]+R[8+B]*p[2]+R[12+B])}function pi(p){let b=t.getBoundingClientRect(),I=u.position,R=f,B=[R.x-I.x,R.y-I.y,R.z-I.z],j=Math.hypot(...B);B=B.map(Ae=>Ae/j);let K=[B[1]*0-B[2]*1,B[2]*0-B[0]*0,B[0]*1-B[1]*0],$=Math.hypot(...K);K=K.map(Ae=>Ae/$);let X=[K[1]*B[2]-K[2]*B[1],K[2]*B[0]-K[0]*B[2],K[0]*B[1]-K[1]*B[0]],P=[p[0]-I.x,p[1]-I.y,p[2]-I.z],U=P[0]*K[0]+P[1]*K[1]+P[2]*K[2],se=P[0]*X[0]+P[1]*X[1]+P[2]*X[2],he=P[0]*B[0]+P[1]*B[1]+P[2]*B[2],Z=Math.tan(u.fov*Ge/2);return[b.width/2+U/(he*Z*b.width/b.height)*b.width/2,b.height/2-se/(he*Z)*b.height/2]}function Hc(p){let b=i.giant||{},I=p.at==="feet"?(b.feet||[]).map(R=>["root",...R]):p.at==="window"?(b.window||[]).map(R=>[null,...R]):p.at==="rim"?(i.climb?.rim||[]).map(R=>[null,...R]):Array.isArray(p.at)?[[null,...p.at]]:b.points?.[p.at]?[[p.at,...b.points[p.at]]]:[];p.card&&I.push(["card"]);for(let[R,B,j]of I){let K=R==="card"?At(p.card,C):At(xs(R,B,j),R?D:C);p.dust&&h.burst("dust",K,Math.round(p.dust/I.length),p.s||.5),p.spark&&h.burst("spark",K,Math.round(p.spark/I.length),p.s||.5)}}if(os?(window.cap={motion:k,rot:H,step(p,b=1){for(let I=0;I<b;I++)fi(p,0);c.render()},setRot(p,b){H.tx=p,H.ty=b,mi(),H.x=H.tx,H.y=H.ty},facing:gr,poke:()=>k.poke(),trigger:(p,b)=>k.trigger(p,b,1),auto(p){k.auto=p},pose(p){k.pose=p},screen(p,b,I){let R=xs(p,b,I);return[...pi(At(R,D)),R[2]]},config:()=>i,paint(p){for(let b of[y,v])b.__i??=b.intensity,b.intensity=p?0:b.__i;d.environment.intensity=p?0:.95,hi=p?1:mr;for(let b of re)b.p.fade!=="out"&&(b.mat.emissive.strength=hi)},behind(p){ui=p?1:0},monster(p){di=p;for(let b of re)b.p.fade!=="out"&&(b.mesh.visible=p)},windowScreen(){let p=([b,I,R,B])=>[[b,I],[R,I],[R,B],[b,B]].map(([j,K])=>pi(At([j,K,0])));return{window:p(ds),art:p(fs)}}},fi(0,0),c.render(),window.captureReady=!0):c.ticker.add(p=>fi(Math.min(p.deltaMS,50)/1e3,performance.now())),Oc){let p=0,b=()=>{if(clearTimeout(p),H.tx=H.ty=0,pr=performance.now(),G)return k.start();k.mode==="out"?(k.toggle(),p=setTimeout(()=>{k.mode!=="out"&&k.toggle()},1800)):k.toggle()};addEventListener("message",I=>{I.origin===location.origin&&I.data?.hcf==="replay"&&b()}),setTimeout(b,450),parent.postMessage({hcf:"s3d",state:"ready",renderer:c.renderer.name},location.origin)}window.__fps={frames:0,t0:performance.now()},c.ticker.add(()=>{window.__fps.frames++})}Nh().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message,Oc&&parent.postMessage({hcf:"s3d",state:"error",message:t.message},location.origin)});
