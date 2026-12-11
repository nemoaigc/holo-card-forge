import{a as Fs,b as Ls,e as zs}from"./chunk-R46FPZWU.js";import{$a as Ns,Aa as Ds,B as It,Ba as Ss,D as hs,Da as Is,E as ds,Ea as Bs,F as us,Fa as ct,G as ms,Ga as Ps,I as A,Ia as ks,J as ee,K as W,Ka as Pt,L as $e,La as Rs,M as fs,Ma as Ms,N as ps,Na as As,O as _s,P as gs,Q as xs,R as ys,Ra as Es,S as vs,Sa as Oe,Za as Vs,_a as Os,a as cr,aa as bs,b as F,ba as nt,ca as at,cb as Us,d as ns,db as Hs,e as Dt,eb as fr,f as De,fa as Bt,fb as Gs,ga as ue,h as St,hb as kt,ia as ur,ib as qs,ja as mr,la as ws,m as de,n as U,o as Se,oa as Ts,p as as,q as Y,r as cs,s as Ie,t as ls,u as V,ua as Be,v as dr,va as Pe,xa as Ve,ya as Cs,za as me}from"./chunk-CS6YONCM.js";import{e as rs,f as bt}from"./chunk-XFOYYSYP.js";import{b as wt}from"./chunk-XRCRXIQD.js";import{a as os}from"./chunk-Q2WBALNZ.js";import{g as ot,k as is}from"./chunk-JHHEGWGO.js";import{b as Ce,n as ss}from"./chunk-I2ZM75GX.js";import{a as Jr,j as vt,q as es,r as hr,s as ts,w as Ct}from"./chunk-XXB7WEYN.js";import{A as yt,C as Zr,E as z,Q as We,R as he,T as Tt,V as oe,W as it,X as je,a as re,b as Ee,d as se,e as ft,f as pt,g as _t,h as gt,n as N,o as xt,q as Ke,w as G,x as lr}from"./chunk-E7WXTQDG.js";var q=class Rt extends je{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return Rt._empty??=(()=>{let e=new Rt({attributes:{}});return e.destroy=yt,e})()}bounds3D;boundsSphere;get vertexCount(){return ys(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new $e("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),s="";for(let i=0;i<r.length;i++){let o=r[i],n=e[o];n.instance||(s+=`${o}:${n.format}|`)}return this._attributeKey=s,s}constructor(e){e={...Rt.defaultOptions,...e};let{positions:r,uvs:s,normals:i,tangents:o,joints:n,weights:a,colors:c,colors1:l}=e,d=e.shrinkBuffersToFit,h={};if(e.attributes)h=e.attributes;else if(e.interleave)h=xs(e,d);else{let m=(u,p,f,v,g)=>{let y=ps(u,p,f,v,g);if(!y)return;let x=new it({data:y.data,label:`attribute-mesh-${p.toLowerCase().substring(1)}`,shrinkToFit:d,usage:oe.VERTEX|oe.COPY_DST});h[p]={buffer:x,format:y.format,stride:y.size*y.data.BYTES_PER_ELEMENT,offset:0}};m(r,"aPosition",3),m(s,"aUV",2),m(i,"aNormal",3,"norm",e.quantizeNormals??!0),m(o,"aTangent",4,"norm",e.quantizeTangents??!0),m(n,"aJoints",4,"int"),m(a,"aWeights",4,"norm"),m(c,"aColor",4,"norm"),m(l,"aColor1",4,"norm")}if(super({attributes:h,indexBuffer:e.indices instanceof it?e.indices:vs(e.indices,h,d),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(m=>!!m.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:m,format:u}=fs(r);if(u&&!u.startsWith("float32"))throw new Error(`[Geometry3D] ${u} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=gs(m)}else this.bounds3D=new Y;this.boundsSphere=new W().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let i=0;i<r.length;i++)r[i].unload();if(super.unload(),e===null&&!this.dynamic)return;let s=this._meshes.items;for(let i=0;i<s.length;i++)s[i]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function Ks(t){return t.geometry instanceof q}function Mt(t,e){return e===null?null:typeof e=="string"?e==="box"?Ks(t)?t.geometry.bounds3D:ls(t,new Y,!1):e==="geometry"?Ks(t)?t.geometry:(N("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(N(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof Y?e:e instanceof W?e.radius<0?(N("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof q||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(N("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var pr=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var _r=new W,ne=class Ws extends V{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=q.EMPTY,material:s=Ve.EMPTY,skeleton:i,castShadow:o,receiveShadow:n,billboardMode:a,weights:c,hitVolume:l,width:d,height:h,depth:m,parent:u,...p}={...Ws.defaultOptions,...G(e)};super({label:"Mesh3D",...p}),this._geometry=r,this._material=s,this._updatePlaceholderMask(),this.skeleton=i,o&&(this._enabledPassBits=A.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new pr(c??new Float32Array(r.morphTargetCount))),l!==void 0&&(this.hitVolume=l),d!==void 0&&(this.width=d),h!==void 0&&(this.height=h),m!==void 0&&(this.depth=m),u?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=Mt(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,s=r>0?new pr(new Float32Array(r)):void 0;this._morph=s;let i=this._view3d;i&&(e&&!s?i._morphedMeshes.remove(this):!e&&s&&i._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===q.EMPTY||this._material===Ve.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&A.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(A.SHADOW):this._disablePassBit(A.SHADOW)}enablePass(e){this._enablePassBit(dr.getOrAllocate(e))}disablePass(e){let r=dr.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(A.TRANSPARENT|A.TRANSMISSION)?r&~A.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new W;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(_r.copyFrom(r.boundsSphere),_r.radius+=r._morphBoundsExpansion,_r.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,s=this.worldTransform;if(r.writeWorldTransform(e,s.elements64),r.writesSpheres){let i=this._geometry;r.writeBoundingSphere(e,s.elements,0,i,this._morph?i._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,Ie(e,"geometry")&&this._destroyGeometry(),Ie(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var lt={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var Ne={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var js={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function fe(t){let e=Object.entries(t),r=e.filter(([,i])=>i.kind==="colour");class s{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(o){this._material=o,this._data=o.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=se.shared.setValue([Be(c[0]),Be(c[1]),Be(c[2])]).toNumber()}}}for(let[i,o]of e){let n;switch(o.kind){case"lane":{let{field:a,lane:c}=o;n={get(){return this._data[a][c]},set(l){let d=this._data[a];d[c]!==Math.fround(l)&&(d[c]=l,this._material.update())}};break}case"scalar":{let{field:a}=o;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[i]},set(a){let c=se.shared.setValue(a);this._tints[i]=c.toNumber(),Pe(this._colours[i],0,c),this._material.update()}};break;case"texture":{let{slot:a}=o;n={get(){return this._material.textures[a]}},o.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(s.prototype,i,n)}return s}function ke(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var $s=fe({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var Ys="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",Xs="normalize(gl_FrontFacing ? vNormal : -vNormal)";function Qs(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${Ys}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${Ys};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${Xs}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${Xs};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[me,Cs]:[me],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var Js=Qs(!1),Zs=Qs(!0);var gr={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var ei={name:"iridescence",requires:[me],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var Jn=`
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
`;function ti(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${Jn}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var xr=ti({name:"pbrLighting",requires:[me],preLighting:{gpu:`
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
`}});var At={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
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
`}}};var ri={name:"sheen",requires:[me],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var si={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var ii={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var oi={name:"transmission",requires:[ii],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var Zn=fe({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),ea=fe({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),ta=fe({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),ra=fe({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),sa=fe({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),ia=fe({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),Ft=class extends Ve{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:s,transmission:i,clearcoat:o,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),i&&(this._passBit=this._passBit&~A.MATERIAL_PASS_MASK|A.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??bs,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(js)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(si)),s&&(c.iridescence=s.texture??s.thicknessTexture,this._featureBits.push(ei)),i&&(c.transmission=i.texture,c.thickness=i.thicknessTexture,this._featureBits.push(oi)),o&&(c.clearcoat=o.texture,c.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(c.clearcoatNormal=o.normalTexture,this._featureBits.push(Zs)):this._featureBits.push(Js)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(ri)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(Ss)):this._featureBits.push(Ds)),this._deriveLayoutFromBits([At,Ne,...this._featureBits,...this.extraBits],c);let l=this.data;l.pbrParams[0]=t.metallic??0,l.pbrParams[1]=t.roughness??1,l.pbrParams[2]=t.occlusionStrength??1,l.pbrParams[3]=t.ior??1.5,l.normalScale=t.normalScale??1,l.transmissionVolume[2]=1e10;let d=l.attenuationColorIrid;if(Pe(d,0,se.shared.setValue(16777215)),d[3]=1.3,e){let h=this.emissive=new $s(this);h.color=e.color??16777215,h.strength=e.strength??1}if(r){let h=this.specular=new Zn(this);h.color=r.color??16777215,h.factor=r.factor??1}if(s){let h=this.iridescence=new ea(this);h.factor=s.factor??1,h.ior=s.ior??1.3,h.thicknessMaximum=s.thicknessMaximum??400,h.thicknessMinimum=s.thicknessMinimum??0}if(i){let h=this.transmission=new ta(this);h.factor=i.factor??1,h.thickness=i.thickness??0,h.attenuationDistance=i.attenuationDistance??1e10,h.attenuationColor=i.attenuationColor??16777215}if(o){let h=this.clearcoat=new ra(this);h.factor=o.factor??1,h.roughness=o.roughness??0,h.normalScale=o.normalScale??1}if(n){let h=this.sheen=new sa(this);h.color=n.color??16777215,h.roughness=n.roughness??0}if(a){let h=this.anisotropy=new ia(this);h.strength=a.strength??1,h.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,s=this._descriptorByEnvKey[r];if(s)return s;let i=[At,e],o=[At,e];return t.environment!==null&&(i.push(gr),o.push(gr)),i.push(xr),o.push(xr),i.push(Ne),o.push(Ne),i.push(...this._featureBits),o.push(...this._featureBits),i.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(i.push(lt),o.push(lt)),s=new It({}),s.update({bitsGpu:i,bitsGl:o}),this._descriptorByEnvKey[r]=s,s}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:s,clearcoat:i,sheen:o,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&ke(t),specular:e&&ke(e),iridescence:r&&ke(r),transmission:s&&ke(s),clearcoat:i&&ke(i),sheen:o&&ke(o),anisotropy:n&&ke(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function yr(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var oa=class Lt extends q{static defaultOptions={...q.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return Lt._spriteQuad??=(()=>{let e=new Lt({flipV:!0});return e.destroy=yt,e})()}constructor(e={}){let r={...Lt.defaultOptions,...e},{width:s,height:i,flipV:o}=r,n=yr(r.widthSegments,1),a=yr(r.heightSegments,1),c=(n+1)*(a+1),l=n*a*2,d=new Float32Array(c*3),h=new Float32Array(c*3),m=new Float32Array(c*2),u=c>65536?new Uint32Array(l*3):new Uint16Array(l*3),p=s*.5,f=i*.5,v=1/n,g=1/a,y=0,x=0,b=0;for(let B=0;B<=a;++B){let S=B*g;for(let _=0;_<=n;++_){let C=_*v;d[y++]=C*s-p,d[y++]=S*i-f,d[y++]=0,h[x++]=0,h[x++]=0,h[x++]=1,m[b++]=C,m[b++]=o?1-S:S}}let T=n+1,w=0;for(let B=0;B<a;++B){let S=(B+0)*T,_=(B+1)*T;for(let C=0;C<n;++C){let D=S+C,k=_+C;u[w++]=D,u[w++]=D+1,u[w++]=k,u[w++]=k,u[w++]=D+1,u[w++]=k+1}}super({...r,positions:d,normals:h,uvs:m,indices:u})}};var pe=class extends V{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:s,shadow:i,...o}=t;super(o),this._color=new se(e),this.intensity=r??1,this.castShadow=s??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},i&&(i.bounds!==void 0&&(this.shadow.bounds=i.bounds),i.cascades!==void 0&&(this.shadow.cascades=i.cascades),i.update!==void 0&&(this.shadow.update=i.update),i.maxDistance!==void 0&&(this.shadow.maxDistance=i.maxDistance),i.lambda!==void 0&&(this.shadow.lambda=i.lambda),i.bias!==void 0&&(this.shadow.bias=i.bias),i.normalBias!==void 0&&(this.shadow.normalBias=i.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(Vs(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var ht=class ni extends pe{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...ni.defaultOptions,...G(e)})}};var ai=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:s}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=s.stride,this.offset=e*s.stride,this.fields=s.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let s=this._baseIndex+t;this._store.markDirtyRange(s,s+e-1)}destroy(){this._store=null}};var ci=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,s=r.items;if(!(t>=0&&e>=0&&t+e<=s.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${s.length} slots).`);if(e===0)return;let i=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(i,i+e-1),r.storeBuffer.writesSpheres)for(let o=t,n=t+e;o<n;o++)r._writeSlotSphere(o)}destroy(){this._batch=null}};var na=/^[A-Za-z][A-Za-z0-9_]*$/,li=["vec4<f32>","vec4<u32>","vec4<i32>"];function hi(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!na.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!li.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${li.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let s=Ts(r),i=new Uint32Array(s.size/4),o=new Float32Array(i.buffer),n={};for(let a of s.elements){let c=a.offset/4,{type:l,value:d}=t[a.name],h=l==="vec4<f32>"?o:i;n[a.name]=c;for(let m=0;m<4;m++)h[c+m]=d[m]}return{struct:r,offsets:n,stride:i.length,defaults:i,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var aa=()=>{},di=class extends Rs{layout;constructor(t,e,r){let s=hi(t),i=e+r;super({stride:s.stride,initialSize:i,indexKey:"_instanceStoreIndex",copier:aa}),this.layout=s,this.allocateBlock({_instanceStoreIndex:-1},i);let{defaults:o,stride:n}=s,a=this.u32Data;for(let c=e;c<i;c++)a.set(o,c*n)}};var ui=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var mi=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var Et=0;function fi(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,s=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,s}var ca={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},pi=0,_i=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++pi;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)je.prototype.unload.call(r);else fi(t),Et++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new ui;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let s=0;s<r.length;s++)this._capture(r[s],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)nt.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let s=t.captures,i=e.buffers;for(let n=0;n<i.length;n++){let a=this._capture(i[n],e,!0);a&&s.push(a)}if(!r)return;let o=r._textures;for(let n=0;n<o.length;n++){if(nt.has(o[n]))continue;let a=this._capture(o[n].source,null,!0);a&&s.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,s=!1;for(let o=this.bodyCount;o<this.count&&!s;o++){let n=this.commands[o];s=n!==t&&n.geometry===r&&n.captures.length>0}let i=s||r._captureTick===this.captureTick;for(let o=0;o<e.length;o++){let n=e[o];if(--n.tailOwners>0||n.generation===this.captureTick){if(!i&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==Et&&(t._lastTextureDirtyId=Et,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof Pt)return;let s=r?-1:this.captureTick,i=this._captures.get(t);return i===void 0?(i=new mi(t,s,e),this._captures.set(t,i),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&i.generation!==s&&(i.generation=s,i.geometries&&(i.geometries.length=0)),e&&i.geometries&&!i.geometries.includes(e)&&i.geometries.push(e)),r&&i.tailOwners++,i}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),fi(t)&&Et++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++pi,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let s=e.drawCalls,{bindGroup:i}=r,o=ca;for(let n=0;n<this.count;n++){let a=n*5,c=s[a+1];if(c===0||s[a]===0)continue;let l=this.commands[n];l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=i,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),o.geometry=l.geometry,o.shader=l.shader,o.state=l.state,o.topology=l.topology,o.size=s[a],o.instanceCount=c,o.start=s[a+2],o.baseVertex=s[a+3],o.firstInstance=s[a+4],t.draw(o)}o.geometry=null,o.shader=null,o.state=null}replay(t,e,r,s,i=0,o=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=s;for(let c=i;c<o;c++){let l=this.commands[c];if(l.dead){l.leftOut=!0;continue}l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=a,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),t.drawIndirect({geometry:l.geometry,shader:l.shader,state:l.state,topology:l.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var gi=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let s=this.count++;s>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[s]=e,this._sortKeys[s]=r,this._uidToLocal.set(t,s),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],s=--this.count;if(e!==s){let i=this.renderableIndices[s],o=this._sortKeys[s],n=this._getUidAtLocal(s);this.renderableIndices[e]=i,this._sortKeys[e]=o,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let s=this.renderableIndices[r];this._setChange(s,1),this._markPending(t,s)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let s=this.items,i=this._sortKeys,o=this.renderableIndices;for(let n=0;n<e;n++)i[n]=t(s[o[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,s=this.renderableIndices,i=this.indices,o=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];i[n]=s[a],o[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,s=this.indices,i=this._sortedKeys;for(let a=0;a<e;a++)i[a]=t(r[s[a]]);let o=e*32,n=0;for(let a=1;a<e;a++){let c=i[a];if(i[a-1]<=c)continue;let l=s[a],d=a-1;do i[d+1]=i[d],s[d+1]=s[d],d--;while(d>=0&&i[d]>c);if(i[d+1]=c,s[d+1]=l,n+=a-1-d,n>o)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let s=this._changes,i=this._localIndices,o=0;for(let p=0;p<this._pendingCount;p++){let f=this._uidToLocal.get(this._pending[p]);if(f===void 0)continue;let v=r[f];(s[v]&2)!==0&&(s[v]&=-3,i[o++]=f)}o>1&&i.subarray(0,o).sort((p,f)=>e[p]-e[f]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,d=this._mergeKeys,h=0,m=0,u=0;for(;;){for(;h<c&&(s[n[h]]&1)!==0;)h++;if(h<c&&(m===o||a[h]<=e[i[m]]))l[u]=n[h],d[u++]=a[h++];else if(m<o){let p=i[m++];l[u]=r[p],d[u++]=e[p]}else break}return u!==t?!1:(this.indices=l,this._mergeIndices=n,this._sortedKeys=d,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,s=r[t];return(s&e)!==0?!1:(r[t]=s|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var vr=new Uint32Array(0),br=new Uint32Array(0),Vt=-1,xi=-2,wr=64,la=60;function yi(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var vi=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new _i;drawData=new Fs;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new gi(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new Ls(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<la))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,s=this.records,i=this.view.count,o=e+wr;this._memberCounts.length<o&&(this._memberCounts=new Uint32Array(o*2),this._left=new Uint8Array(o*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(Vt);for(let c=0;c<e;c++){let l=r[c*5+4],d=c+1<e?r[(c+1)*5+4]:i;n[c]=d-l;for(let h=l;h<d;h++){let m=s[h];m>=a.length&&(a=this._growRows(m+1)),a[m]=c}}this._recordCount=i,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(Vt);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=Vt,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let s=this.commandList;return r>=s.bodyCount?s.releaseTail(s.commands[r]):++this._deadCount*2>s.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,s=this._joining,i=this._rowCommand,o=this._firstEdited,n=0;for(let _=0;_<this._joiningCount;_++){let C=e[s[_]];if(!C||(C._lastRenderPass&r)===0)continue;let D=C._storeIndex;if(D>=i.length&&(i=this._growRows(D+1)),i[D]!==Vt)continue;let k=C._passCache[r];if(!k)return!1;let I=this._find(C,k);if(I<0&&(I=this._record(C,k),I<0))return!1;this._memberCounts[I]++===0&&I<this.commandList.bodyCount&&this._deadCount--,i[D]=xi-I,s[n++]=D,I<o&&(o=I)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,l=this._memberCounts,d=a.count;for(;a.count>c&&l[a.count-1]===0;)a.count--;let h=a.count;if(o===1/0)return!0;o>h&&(o=h);let m=t.count;vr.length<m&&(vr=new Uint32Array(Math.ceil(m*1.5))),br.length<h&&(br=new Uint32Array(h*2));let u=vr,p=br,f=this.records,v=this._recordCount,g=a.commands,y=this.drawData.drawCalls,x=this._left,b=y[o*5+4],T=b,w=!1;for(let _=o;_<h;_++){let C=g[_],D=l[_],k=y[_*5+4],I=_+1<d?y[(_+1)*5+4]:v;if(y[_*5+4]=T,y[_*5+1]=D,x[_]===0)for(let O=k;O<I;O++)u[T++]=f[O];else{x[_]=0;for(let O=k;O<I;O++){let P=f[O];i[P]>=0&&(u[T++]=P)}}p[_]=T,T=y[_*5+4]+D,C.leftOut&&D>0&&_<c&&(w=!0,C.leftOut=!1),C.dead=D===0}if(T!==m)return!1;for(let _=0;_<n;_++){let C=s[_],D=xi-i[C];i[C]=D,u[p[D]++]=C}let B=u.subarray(b,m),S=this.glData;if(S.indexStaging){let _=S.indexTexture;_.ensureCapacity(m),f.length<_.data.length&&(S.indexStaging=new Uint32Array(_.data.length),S.indexStaging.set(f.subarray(0,b))),S.indexStaging.set(B,b),S.lastVisibilityDirtyId=-1}else{if(m>b){let _=this.gpuData.instanceBuffer,C=_.ensureSize(m);C!==f&&C.set(f.subarray(0,b)),C.set(B,b),_.upload(m,C!==f?0:b)}w&&this.gpuData.bundleDirtyId++}return this._recordCount=m,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,s=r.length-1,i=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let o=yi(e.batchKey,i)&s;;o=o+1&s){let n=r[o];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+wr)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,s=this.commandList.commands[t],i=yi(s.batchKey,s.textureSetId)&r;for(;e[i]!==0;)i=i+1&r;e[i]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let s=this.commandList,i=s.commands[t];if(r.batchKey!==i.batchKey||t>=s.bodyCount&&this._memberCounts[t]===0)return!1;let o=e.geometry._geometryAtlasAllocation;if(i.geometry!==(o?o.atlas.geometry:e.geometry))return!1;if(o){let a=this.drawData.drawCalls;if(a[t*5]!==o.indexCount||a[t*5+2]!==o.firstIndex)return!1}let n=i.batchBindGroup;return n?i.merged?i.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,s=r.commands,i=r.bodyCount;for(;i<r.count&&this._memberCounts[i]>0;)i++;if(i===r.count){if(i-r.bodyCount===wr)return-1;r.next(),this._memberCounts[i]=0,this.drawData.ensureCapacity(i+1)[i*5+4]=this._recordCount}let o=this.glData.indexStaging!==null,n=s[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:t.geometry,d=s[i];r.captureTail(d,l,n?a:null),d.geometry=l,d.shader=e.shader,d.globalBindGroup=s[0].globalBindGroup,d.batchBindGroup=n?o?a._getMergedBindGroup():a._getBindGroup():void 0,d.state=hs(e.batchKey,e.state),d.topology=e.topology,d.batchKey=e.batchKey,d.textureSetId=n?a._textureSetId:0,d.merged=n&&o,d.dead=!1,d.leftOut=!1;let h=this.drawData.drawCalls;return h[i*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,h[i*5+2]=c?c.firstIndex:0,h[i*5+3]=c&&!o?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(i),this._quietFrames=0,i}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var ha=new Float32Array(4),bi=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new W,e=this._batch.storeBuffer,r=e.boundingSpheres,s=this._storeIndex*4;if(!e.writesSpheres||r===null){let i=this.geometry;if(i===void 0)return t.makeEmpty();r=ha,s=0,Ms(r,0,e.data,this._storeIndex*24,i,0)}return t.center.set(r[s],r[s+1],r[s+2]),t.radius=r[s+3],t}destroy(){this._batch=null}};var da=0,wi=new U,ua={worldTransform:wi,_worldVisible:1},Ot=class{uid=++da;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??ua,this.storeBuffer=new As;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,s={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(s,r);let i=[],o=new Uint32Array(r);for(let n=0;n<r;n++)i.push(new bi(n,this._baseIndex+n,this)),o[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=i,this._dirtyIndices=o,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new di(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(wi)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,s=t.elements64,i=e*12;r[i]=s[0],r[i+1]=s[1],r[i+2]=s[2],r[i+3]=s[3],r[i+4]=s[4],r[i+5]=s[5],r[i+6]=s[6],r[i+7]=s[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,s=this.storeBuffer.fl64Data,i=e.elements64,o=r*12;s[o]=i[0],s[o+1]=i[1],s[o+2]=i[2],s[o+3]=i[3],s[o+4]=i[4],s[o+5]=i[5],s[o+6]=i[6],s[o+7]=i[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let s=this._baseIndex+t;e.writeBoundingSphere(s,e.data,s*24,r,0)}get matrices(){return this._matrices??=new ci(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new ai(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,s,i,o){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let m=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${m}`)}let{layout:c}=n,l=this._baseIndex+t,d=l*c.stride+a,h=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;h[d]=r,h[d+1]=s,h[d+2]=i,h[d+3]=o,n.markDirty(l)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let s=this._baseIndex+t;this.storeBuffer.u32Data[s*24+17]=e._materialIndex,this.storeBuffer.markDirty(s)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],s=e?1:0;r._worldVisible!==s&&(r._worldVisible=s,this.storeBuffer.writeVisibility(this._baseIndex+t,s),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],s=r._lastRenderPass,i=e&~s,o=s&~e,n=o;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=i;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new vi({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,i|o&&(this._editsPending=!0),i&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let s=0;s<r.length;s++){let i=r[s];if(i===null)continue;let o=i._storeIndex,n=i.geometry;o<0||n===void 0||t.writeBoundingSphere(o,e,o*24,n,i._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var Ti=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(ur(e*12))}get buffer(){return this._buffer??=new Pt({data:this.data,usage:oe.STORAGE|oe.COPY_DST|oe.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new is({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=mr(this.data.length);return this._textureSource=new Zr({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new z({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&ws(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=ur(r);let s=new Float32Array(r);if(s.set(this.data),this.data=s,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:i,height:o}=mr(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==i||this._textureSource.height!==o)&&this._textureSource.resize(i,o),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var Ci=.01,Di=t=>t>0?t*t:0,Si=t=>{let e=t>Ci?t:Ci,r=e*e;return r*r},Ii=(t,e,r)=>{let s=-r[8],i=-r[9],o=-r[10],n=1/Math.sqrt(s*s+i*i+o*o);t[e+8]=s*n,t[e+9]=i*n,t[e+10]=o*n},ma=(t,e,r)=>{let s=t.worldTransform.elements;if(e[r]=s[12],e[r+1]=s[13],e[r+2]=s[14],Pe(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,Ii(e,r,s);else if(t.type==="point"){e[r+3]=1;let i=t;e[r+7]=Di(i.range),e[r+15]=Si(i.radius)}else if(t.type==="spot"){e[r+3]=2;let i=t;e[r+7]=Di(i.range),e[r+15]=Si(i.radius),Ii(e,r,s);let o=i.coneAngle*pt;e[r+11]=Math.cos(o),e[r+12]=Math.cos(o*(1-i.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=Ns(t)},Bi=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){ma(t,this.data,this._count*16),this._count++}};var Pi={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var Tr={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var ki={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var Ri={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var Mi={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Ai={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Fi=24;function fa(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let s=t.splits;e[r+20]=s?.[0]??1e30,e[r+21]=s?.[1]??1e30,e[r+22]=s?.[2]??1e30,e[r+23]=s?.[3]??1e30}var Li=class{data=new Float32Array(Os*Fi);_count=0;get count(){return this._count}reset(){this._count=0}add(t){fa(t,this.data,this._count*Fi),this._count++}};var Ue=class Ei{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new F,this.direction=r!==void 0?r:new F(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new Ei().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new F,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new F;let s=e.x-this.origin.x,i=e.y-this.origin.y,o=e.z-this.origin.z,n=s*this.direction.x+i*this.direction.y+o*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,s=e.y-this.origin.y,i=e.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z;if(o<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*o,a=this.origin.y+this.direction.y*o,c=this.origin.z+this.direction.z*o,l=n-e.x,d=a-e.y,h=c-e.z;return l*l+d*d+h*h}intersectSphere(e,r){let s=this.intersectSphereT(e);return s===-1?null:this.at(s,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,s=e.center.y-this.origin.y,i=e.center.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z,n=r*r+s*s+i*i-o*o,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),l=o-c,d=o+c;return d<0?-1:l<0?d:l}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let s=e.normal.dot(this.direction);if(s===0)return e.distanceToPoint(this.origin)===0?(r||=new F,r.copyFrom(this.origin)):null;let i=-e.distanceToPoint(this.origin)/s;return i<0?null:this.at(i,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let s=this.intersectBoxT(e);return s===-1?null:this.at(s,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,s=1/this.direction.y,i=1/this.direction.z,o=this.origin,n,a,c,l,d,h;return r>=0?(n=(e.min.x-o.x)*r,a=(e.max.x-o.x)*r):(n=(e.max.x-o.x)*r,a=(e.min.x-o.x)*r),s>=0?(c=(e.min.y-o.y)*s,l=(e.max.y-o.y)*s):(c=(e.max.y-o.y)*s,l=(e.min.y-o.y)*s),n>l||c>a||((c>n||Number.isNaN(n))&&(n=c),(l<a||Number.isNaN(a))&&(a=l),i>=0?(d=(e.min.z-o.z)*i,h=(e.max.z-o.z)*i):(d=(e.max.z-o.z)*i,h=(e.min.z-o.z)*i),n>h||d>a)||((d>n||Number.isNaN(n))&&(n=d),(h<a||Number.isNaN(a))&&(a=h),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var Ye=class Vi{x=0;y=0;static get shared(){return Cr.x=0,Cr.y=0,Cr}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new Vi(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,s=this){return s.x=this.x+e.x*r,s.y=this.y+e.y*r,s}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,s=this){return s.x=cr(this.x,e.x,r.x),s.y=cr(this.y,e.y,r.y),s}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let s=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*s,r.y=this.y*s,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,s=this.y-e.y;return Math.sqrt(r*r+s*s)}distanceToSquared(e){let r=this.x-e.x,s=this.y-e.y;return r*r+s*s}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let s=this.x,i=this.y,o=e.elements;return r.x=o[0]*s+o[3]*i+o[6],r.y=o[1]*s+o[4]*i+o[7],r}rotate(e,r=this){let s=Math.cos(e),i=Math.sin(e),o=this.x,n=this.y;return r.x=o*s-n*i,r.y=o*i+n*s,r}rotateAround(e,r,s=this){let i=Math.cos(r),o=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return s.x=n*i-a*o+e.x,s.y=n*o+a*i+e.y,s}},Cr=new Ye;function Oi(){return{point:new F,normal:new F,uv:new Ye,distance:-1,triangleIndex:-1}}function Xe(){return{target:null,point:new F,localPoint:new F,normal:new F,uv:new Ye,distance:-1,triangleIndex:-1}}function Ni(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Ui(t,e,r,s=1/0){if(e.topology!=="triangle-list")return-1;let i=e.bounds3D,o=t.intersectBoxT(i);if(o===-1||o>=s&&!i.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,l=c?c.data:null,d=l?l.length/3:a.length/9,h=t.origin.x,m=t.origin.y,u=t.origin.z,p=t.direction.x,f=t.direction.y,v=t.direction.z,g=s,y=-1,x=0,b=0,T=0,w=0,B=0;for(let C=0;C<d;C++){let D=l?l[C*3]:C*3,k=l?l[C*3+1]:C*3+1,I=l?l[C*3+2]:C*3+2,O=a[D*3],P=a[D*3+1],R=a[D*3+2],M=a[k*3],L=a[k*3+1],H=a[k*3+2],X=a[I*3],Q=a[I*3+1],or=a[I*3+2],le=M-O,ve=L-P,J=H-R,Z=X-O,be=Q-P,we=or-R,Ge=f*we-v*be,ie=v*Z-p*we,rt=p*be-f*Z,E=le*Ge+ve*ie+J*rt;if(E>-1e-7&&E<1e-7)continue;let K=1/E,ze=h-O,st=m-P,Te=u-R,qe=K*(ze*Ge+st*ie+Te*rt);if(qe<0||qe>1)continue;let Yr=st*J-Te*ve,Xr=Te*le-ze*J,Qr=ze*ve-st*le,nr=K*(p*Yr+f*Xr+v*Qr);if(nr<0||qe+nr>1)continue;let ar=K*(Z*Yr+be*Xr+we*Qr);ar<1e-7||ar>=g||(g=ar,y=C,x=qe,b=nr,T=ve*we-J*be,w=J*Z-le*we,B=le*be-ve*Z)}if(y<0)return-1;let S=Math.sqrt(T*T+w*w+B*B);S>0?r.normal.set(T/S,w/S,B/S):r.normal.set(0,0,0),r.point.set(h+p*g,m+f*g,u+v*g),r.distance=g,r.triangleIndex=y;let _=e.attributes.aUV?.buffer.data;if(_ instanceof Float32Array&&l){let C=l[y*3],D=l[y*3+1],k=l[y*3+2],I=1-x-b;r.uv.x=_[C*2]*I+_[D*2]*x+_[k*2]*b,r.uv.y=_[C*2+1]*I+_[D*2+1]*x+_[k*2+1]*b}else if(_ instanceof Float32Array){let C=y*3,D=y*3+1,k=y*3+2,I=1-x-b;r.uv.x=_[C*2]*I+_[D*2]*x+_[k*2]*b,r.uv.y=_[C*2+1]*I+_[D*2+1]*x+_[k*2+1]*b}else r.uv.x=x,r.uv.y=b;return g}function Hi(t){if(t instanceof W){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof Y||t instanceof q){let{min:e,max:r}=t instanceof q?t.bounds3D:t,s=Math.max(e.x*e.x,r.x*r.x),i=Math.max(e.y*e.y,r.y*r.y),o=Math.max(e.z*e.z,r.z*r.z);return s+i+o}return t.boundingRadiusSq}function Gi(t,e,r,s=1/0){if(e instanceof Y){let i=t.intersectBoxT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}if(e instanceof W){let i=t.intersectSphereT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}return e instanceof q?Ui(t,e,r,s):e.raycast(t,r)}var He={};function _e(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:He,hit:Xe(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,zi)),r}var zi={hit3D:{configurable:!0,get(){let t=_e(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=_e(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=_e(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(rs.prototype,zi);var Wi=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],qi=200,pa=6e4,ji=Object.create(null);for(let t of[...Wi,"mouseover","mouseout","wheel"])t.endsWith("outside")||(ji[t]={onKey:"on"+t,captureKey:t+"capture"});function te(t,e,r){let s=t,i=t._events[e];if(i)if("fn"in i)i.once&&s.removeListener(e,i.fn,void 0,!0),i.fn.call(i.context,r);else for(let o=0,n=i.length;o<n&&!r.propagationImmediatelyStopped;o++)i[o].once&&s.removeListener(e,i[o].fn,void 0,!0),i[o].fn.call(i[o].context,r)}var _a=0,ga=1,Ki=2,Dr=3;function ae(t,e){return t[e]}var Ir=!1;xt.register({clear:()=>{Ir=!1}});function Sr(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var $i=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=He;_movePick3D=null;_cursorFallback;_lastHit=Xe();_raycastHit=Xe();_scratchWorldRay=new Ue;_scratchGlobal=new Ye;_scratchLocalRay=new Ue;_scratchNormalMatrix=new U;_scratchWorldPoint=new F;_scratchCenter=new F;_scratchHit=Oi();_scratchClipRay=new Ue;_scratchClipPoint=new F;constructor(t){this._view=t,t.eventMode="static";for(let e of Wi)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=He,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!Ir&&bt.defaultEventMode!==void 0&&(Ir=!0,bt.defaultEventMode!=="passive"&&N(`The renderer eventMode default ('${bt.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,s=r.width,i=r.height,o=(t+r.anchor.x*s)/s,n=(e+r.anchor.y*i)/i;return o>=0&&o<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,s=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(s.x,s.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let i=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,i)?(e||(this._raycastHit=Xe()),i):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let s=this._interactiveList,i=s.pop();i!==t&&(s[r]=i,i._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,s=t.origin.x,i=t.origin.y,o=t.origin.z,n=this._clipVolumeCount>0?++_a:0,a=1/0,c=null,l=null,d=!1;for(let h=0;h<r.length;h++){let m=r[h],u=m._hitVolumeResolved??m._getDefaultHitVolume();if(!u||m._worldVisible===0)continue;let p=m.worldTransform.elements;this._scratchCenter.set(p[12],p[13],p[14]);let f=Hi(u)*m._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>f||n!==0&&!this._passesClipPrefilter(m,t,n))continue;let v=this._toLocalRay(t,m._getInverseWorldTransform());if(Gi(this._scratchLocalRay,u,this._scratchHit,a*v)<0)continue;this._scratchHit.point.applyAffineMatrix4(m.worldTransform,this._scratchWorldPoint);let g=this._scratchWorldPoint.x-s,y=this._scratchWorldPoint.y-i,x=this._scratchWorldPoint.z-o,b=Math.sqrt(g*g+y*y+x*x);if(b>=a)continue;let T=this._resolvePickTarget(m,this._scratchWorldPoint);T&&(a=b,c=T,l=m,d=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(d?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let s=t.direction,i=e.elements,o=i[0]*s.x+i[4]*s.y+i[8]*s.z,n=i[1]*s.x+i[5]*s.y+i[9]*s.z,a=i[2]*s.x+i[6]*s.y+i[10]*s.z,c=Math.sqrt(o*o+n*n+a*a)||1,l=1/c;return r.direction.x=o*l,r.direction.y=n*l,r.direction.z=a*l,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,s=t.isInteractive()?t:null,i=t.parent;for(;i;){if(!i._interactiveChildren||i._eventMode==="none"||r&&i._hitVolumeInput!==null&&!this._clipContains(i,e))return null;s===null&&i.isInteractive()&&(s=i),i=i.parent}return s}_passesClipPrefilter(t,e,r){let s=t.parent;for(;s;){let i=s._hitVolumeInput!==null?s._hitVolumeResolved:null;if(i!==null){if(s._clipRayStamp!==r){s._clipRayStamp=r;let o=e.applyMatrix4(s._getInverseWorldTransform(),this._scratchClipRay);i instanceof Y?s._clipRayHit=o.intersectBoxT(i)!==-1:i instanceof W?s._clipRayHit=o.intersectSphereT(i)!==-1:i instanceof q?s._clipRayHit=o.intersectBoxT(i.bounds3D)!==-1:s._clipRayHit=!0}if(!s._clipRayHit)return!1}s=s.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let s=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof Y||r instanceof W?r.containsPoint(s):r instanceof q?r.bounds3D.containsPoint(s):r.containsPoint===void 0||r.containsPoint(s)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),s=!1;if(r){r.lastEventTime=e.timeStamp;let i=r.overPath?Sr(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,i,null),i){let o=e.pointerType==="mouse"||e.pointerType==="pen";s=this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._emitEnterLeaveWalk(e,i,null,!1,o)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,s&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let o=this._emit3DChain(e,"pointerover",r);i&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,i),s.overPath&&this._releasePath(s.overPath),s.overPath=this._capturePath(r),o&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.button??0,o=s.pressPathByButton[i];o?this._releasePath(o):s.heldPressCount++,s.pressPathByButton[i]=r?this._capturePath(r):this._acquirePath(),s.clickToken=He,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let s=this._pointerRecords.get(e.pointerId);if(!s&&r&&(s=this._getPointerRecord(e.pointerId,e.timeStamp)),s){s.lastEventTime=e.timeStamp;let i=s.overPath?Sr(s.overPath):null;if(i!==r){let o=e.pointerType==="mouse"||e.pointerType==="pen";i&&(this._writeFields(e,i,r),this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._isInChain(i,r)||this._emitEnterLeaveWalk(e,i,r,!1,o)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),o&&this._emit3DChain(e,"mouseover",r),(!i||!this._isInChain(r,i))&&this._emitEnterLeaveWalk(e,r,i,!0,o)),s.overPath&&this._releasePath(s.overPath),s.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,s=r?this._capturePath(r):null,i=!1;this._writeFields(e,r,r),r&&(i=this._emit3DChain(e,t,r,s)),this._reconcileRelease(e,s,!0),s&&this._releasePath(s),i&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let s=r.clickTarget3D;if(this._writeFields(e,s,this._currentPick3D),!s)return;let i=e.detail;e.detail=r.clickDetail;let o;try{o=this._emit3DChain(e,t,s)}finally{e.detail=i}o&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let s=this._pointerRecords.get(t.pointerId);s&&(s.lastEventTime=t.timeStamp);let i=t.button??0,o=s?s.pressPathByButton[i]:null;if(!s||!o)return;let n=Sr(o);s.pressPathByButton[i]=null,s.heldPressCount--,this._releasePath(o);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(s.clickTarget3D=a,s.clickDetail=a?this._countClick(t.pointerId,i,a):0,s.clickToken=t.nativeEvent):s.heldPressCount===0&&this._freePointerRecord(t.pointerId,s)}_emitUpOutsideWalk(t,e,r){let s=t.pointerType,i=null,o="";s==="touch"?(i="touchendoutside",o="ontouchendoutside"):(s==="mouse"||s==="pen")&&(i=t.button===2?"rightupoutside":"mouseupoutside",o=t.button===2?"onrightupoutside":"onmouseupoutside");let n=_e(t),a=t,c=a.type,l=t.target,d=t.currentTarget,h=n.target,m=n.currentTarget,u=t.path,p=t.eventPhase,f=t.propagationStopped,v=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Dr,t.target=e,n.target=e;let g=e;try{for(;g&&(r===null||!r.includes(g));)g.isInteractive()&&(t.currentTarget=g,n.currentTarget=g,a.type="pointerupoutside",ae(g,"onpointerupoutside")?.call(g,t),te(g,"pointerupoutside",t),i&&(a.type=i,ae(g,o)?.call(g,t),te(g,i,t))),g=g.parent}finally{a.type=c,t.target=l,t.currentTarget=d,n.target=h,n.currentTarget=m,t.path=u,t.eventPhase=p,t.propagationStopped=f,t.propagationImmediatelyStopped=v}return g}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let s=performance.now(),i=this._clickHistories.get(t);i||(this._sweepClickHistories(s),i=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,i)),i.lastClickTime=s;let o=i.byButton[e];return o||(o=i.byButton[e]={clickCount:0,target:null,timeStamp:0}),o.target===r&&s-o.timeStamp<qi?o.clickCount++:o.clickCount=1,o.target=r,o.timeStamp=s,o.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=qi){let s=r.byButton;for(let i=0;i<s.length;i++){let o=s[i];o&&(o.clickCount=0,o.target=null,o.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:He},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=pa&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let s=0;s<r.length;s++){let i=r[s];i&&(this._releasePath(i),r[s]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=He,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let s=_e(t);r!==null&&Ni(this._lastHit,s.hit),s.hasHit=r!==null,s.target=e,s.token=t.nativeEvent}_emit3DChain(t,e,r,s){let i=_e(t),o=t,n=o.type,a=t.target,c=t.currentTarget,l=i.currentTarget,d=t.path,h=t.eventPhase,m=t.propagationStopped,u=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,o.type=e,t.target=r;let{onKey:p,captureKey:f}=ji[e],v=s==null,g=s??this._capturePath(r);t.path=g;let y=!1;try{t.eventPhase=ga;for(let x=0,b=g.length-1;x<b;x++){let T=g[x];if(T.isInteractive()&&(t.currentTarget=T,i.currentTarget=T,ae(T,p)?.call(T,t),te(T,f,t),t.propagationStopped||t.propagationImmediatelyStopped)){y=!0;break}}if(!y&&r.isInteractive()&&(t.eventPhase=Ki,t.currentTarget=r,i.currentTarget=r,ae(r,p)?.call(r,t),te(r,f,t),te(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(y=!0)),!y){t.eventPhase=Dr;for(let x=g.length-2;x>=0;x--){let b=g[x];if(b.isInteractive()&&(t.currentTarget=b,i.currentTarget=b,ae(b,p)?.call(b,t),te(b,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){y=!0;break}}}}finally{v&&this._releasePath(g),o.type=n,t.target=a,t.currentTarget=c,i.currentTarget=l,t.path=d,t.eventPhase=h,t.propagationStopped=m,t.propagationImmediatelyStopped=u}return y}_emitEnterLeaveWalk(t,e,r,s,i){let o=s?"pointerenter":"pointerleave",n=s?"pointerentercapture":"pointerleavecapture",a=s?"onpointerenter":"onpointerleave",c=s?"mouseenter":"mouseleave",l=s?"mouseentercapture":"mouseleavecapture",d=s?"onmouseenter":"onmouseleave",h=_e(t),m=t,u=m.type,p=t.target,f=t.currentTarget,v=t.path,g=t.eventPhase,y=t.propagationStopped,x=t.propagationImmediatelyStopped,b=h.target,T=h.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Ki;let w=e;try{for(;w&&(s?w!==r:!this._isInChain(w,r));)w.isInteractive()&&(h.target=w,h.currentTarget=w,t.target=w,t.currentTarget=w,m.type=o,ae(w,a)?.call(w,t),te(w,n,t),te(w,o,t),i&&(m.type=c,ae(w,d)?.call(w,t),te(w,l,t),te(w,c,t))),w=w.parent}finally{h.target=b,h.currentTarget=T,m.type=u,t.target=p,t.currentTarget=f,t.path=v,t.eventPhase=g,t.propagationStopped=y,t.propagationImmediatelyStopped=x}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let s=_e(t),i=t.pointerType,o=null,n="";i==="touch"?(o="globaltouchmove",n="onglobaltouchmove"):(i==="mouse"||i==="pen")&&(o="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,l=t.currentTarget,d=s.currentTarget,h=t.eventPhase,m=t.propagationStopped,u=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Dr;try{for(let p=0;p<e.length;p++){let f=e[p],v=f._events;v.globalpointermove===void 0&&!f.onglobalpointermove&&(o===null||v[o]===void 0&&!ae(f,n))||f.isInteractive()&&f._worldVisible!==0&&this._resolvePickTarget(f)&&(t.currentTarget=f,s.currentTarget=f,a.type="globalpointermove",ae(f,"onglobalpointermove")?.call(f,t),te(f,"globalpointermove",t),o&&(a.type=o,ae(f,n)?.call(f,t),te(f,o,t)))}}finally{a.type=c,t.currentTarget=l,s.currentTarget=d,t.eventPhase=h,t.propagationStopped=m,t.propagationImmediatelyStopped=u}}};function Qe(t){let e=!1,r=t.parent;for(;r;){let s=r._eventMode;if(s==="none"||!r._interactiveChildren)return 0;(s==="static"||s==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function Br(t,e,r){let s=t.children;for(let i=0;i<s.length;i++){let o=s[i],n=o._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&o._hasPickVolume())&&e._addInteractive(o),o._interactiveChildren&&Br(o,e,r||a)}}function Pr(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i._pickIndex!==-1&&e._removeInteractive(i),i._eventMode!=="none"&&i._interactiveChildren&&Pr(i,e)}}function Yi(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._hasPickVolume()&&e._addInteractive(i),i._interactiveChildren&&Yi(i,e)))}}function Xi(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._pickIndex!==-1&&e._removeInteractive(i),i._interactiveChildren&&Xi(i,e)))}}var Qi={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,s=e==="dynamic",i=-1,o=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(i=Qe(this),i!==0&&(o=this._isPickCandidate()||i===2));let n=this._pickIndex!==-1;o!==n?o?r._addInteractive(this):r._removeInteractive(this,s):n&&s!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",l=e==="none"||!this._interactiveChildren,d=t==="none"||!this._interactiveChildren;a===c&&l===d||l&&d||this.children.length===0||(i===-1&&(i=Qe(this)),i!==0&&(d?Pr(this,r):l?Br(this,r,c||i===2):i!==2&&(c?Yi(this,r):Xi(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=Qe(this);if(r===0)return;let s=this._view3d.events;t?Br(this,s,this.isInteractive()||r===2):Pr(this,s)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=Mt(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&Qe(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new U,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var dt=class extends V{batch;constructor(t){let{size:e,parent:r,cull:s,instanceData:i,...o}=G(t);super({label:"BatchedMesh3D",...o}),this.batch=new Ot({size:e,renderData:this,instanceData:i}),this.batch.cull=s??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,s,i,o){this.batch.setInstanceDataAt(t,e,r,s,i,o)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let s=e[r].geometry;s&&(t.has(s)||(t.add(s),s.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=Ie(t,"geometry"),r=Ie(t,"material");if(e||r){let s=new Set,i=new Set;for(let o of this.batch.items)e&&o.geometry&&!s.has(o.geometry)&&(s.add(o.geometry),o.geometry.destroy(!0)),r&&o.material&&!i.has(o.material)&&(i.add(o.material),o.material.destroy(t))}this.batch.destroy()}};var Nt=class Re extends V{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new U;view=new U;viewProjection=new U;frustum=new Es;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new Ke(0,0,1,1);jitter=new _t;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:s,zoom:i,near:o,far:n,orthographicSize:a,clippingPlane:c,renderTexture:l,...d}={...Re.defaultOptions,...G(e)};super({label:"Camera3D",...d}),this.mode=r,this.fov=s,this.zoom=i,this.near=o,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=l??null}usePerspective(e=Re.defaultOptions.fov,r=Re.defaultOptions.near,s=Re.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=s}useOrthographic(e=Re.defaultOptions.orthographicSize,r=Re.defaultOptions.near,s=Re.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=s}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let s=this.orthographicSize/this.zoom;r.makeOrthographic(-s,s,s/e,-s/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*pt/2)/this.zoom}};var Ji=class Ut{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let s=0;s<r.tracks.length;s++)r.tracks[s].valueSize>Ut._scratchBuffer.length&&(Ut._scratchBuffer=new Float32Array(r.tracks[s].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,s=this.time+e*this.animationSpeed;(s>=r||s<0)&&(this.loop?r>0?(s%=r,s<0&&(s+=r),this._looped=!0):s=0:(s=s<0?0:r,this._completed=!0,this.stop())),this.time=s;let i=this.weight;if(i===0)return;let o=Ut._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let l=0;l<n.length;l++){let d=n[l],h=a[l];if(!h)continue;let m=c[l];if(!h.dirty)c[l]=d.evaluate(this.time,m,h.values),h.weight=i,h.dirty=!0;else{c[l]=d.evaluate(this.time,m,o);let u=h.weight+i;u>0&&d.blendInto(h.values,o,i/u),h.weight=u}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,s=this._trackIndices;for(let i=0;i<e.length;i++){let o=r[i];s[i]=e[i].evaluate(this.time,s[i],o.values),o.binding.apply(o.values)}}};var j=class{};var Zi=class extends j{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let s=0;s<r;s++)e[s]=t[s]}};var eo=class extends j{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var to=class extends j{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],s=t[2],i=t[3],o=e*e+r*r+s*s+i*i;if(o===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(o);this._target.set(e*n,r*n,s*n,i*n)}};var ro=class extends j{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var so=class extends j{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,s=t[0],i=t[1],o=t[2],n=t[3],a=s*s+i*i+o*o+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=s*c,r[e+1]=i*c,r[e+2]=o*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var io=class extends j{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var oo=class extends j{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var no=class extends j{apply(){}};function ao(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let i=t.boneIndex;switch(t.channel){case"position":return new ro(t.skeleton,i*3);case"quaternion":return new so(t.skeleton,i*4);case"scale":return new io(t.skeleton,i*3)}}let e=t.target;if(!e)return new no;let r=t.channel,s=e[r];return s instanceof F||s instanceof cs?new oo(s):s instanceof Se||s instanceof as?new to(s):typeof s=="number"?new eo(e,r):xa(s)?new Zi(s):new no}function xa(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var co=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var lo=class ho{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:s,nodeMap:i,autoUpdate:o,autoPlay:n}={...ho.defaultOptions,...G(e)};this.target=r,this._nodeMap=i,this._autoUpdate=o,s&&this.addAnimations(s);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,s])=>this._animations.set(r,s)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let s=0;s<e.length;s++)e[s].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let s=this._animations.get(e);if(!s)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=s}let r=this._stateCache.get(e);return r||(r=new Ji(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let s=0;s<r.length;s++)e._accumulators[s]=this._getAccumulator(r[s])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,s=this._states,i=s.length;this._updating=!0;for(let a=0;a<i;a++)s[a]._update(r);let o=this._accumulatorList,n=o.length;for(let a=0;a<n;a++){let c=o[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<i;a++)if(s[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let s=0;s<e.length;s++)e[s].playing&&(e[r++]=e[s]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(hr.shared.add(this._onTick,void 0,es.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(hr.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let s=r.split("."),i=s.pop(),o=s.join("."),n,a,c=-1;if(this._nodeMap){let h=parseInt(o,10);if(!isNaN(h)){let m=this._nodeMap[h];m&&(m instanceof V?n=m:(a=m.skeleton,c=m.boneIndex))}}if(!n&&!a){let h=uo(this.target,o);n=h?.node,a=h?.skeleton,c=h?.boneIndex??-1}let l=ao({target:n,channel:i,skeleton:a,boneIndex:c}),d=new co(l,e.valueSize);return this._accumulators[r]=d,this._accumulatorList.push(d),d}};function uo(t,e){if(t.label===e)return{node:t};if(t instanceof ne&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let s=uo(r,e);if(s)return s}}var Ht=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!nt.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var mo=class fo extends pe{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:s,...i}={...fo.defaultOptions,...G(e)};super({label:"PointLight",...i}),this.range=r,this.radius=s,this.castShadow&&N("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var po=class _o extends pe{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:s,coneAngle:i,penumbra:o,...n}={..._o.defaultOptions,...G(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=s,this.coneAngle=i,this.penumbra=o}};var kr=new U,go=0,xo=class yo{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++go;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...yo.defaultOptions,...G(e)};let{parent:r,joints:s,inverseBindMatrices:i,labels:o,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=s.length,this.parent=r,this.joints=s,this.inverseBindMatrices=i,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(o){this._labelToIndex=Object.create(null);for(let a=0;a<o.length;a++)this._labelToIndex[o[a]]=a}n&&(kr.fromArray(n).getInverse(kr,!0),this._bindShapeInverse=new Float32Array(kr.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,s,i,o,n,a,c,l=1,d=1,h=1){let m=e*3;this.localPosition[m+0]=r,this.localPosition[m+1]=s,this.localPosition[m+2]=i;let u=e*4;this.localRotation[u+0]=o,this.localRotation[u+1]=n,this.localRotation[u+2]=a,this.localRotation[u+3]=c;let p=e*3;this.localScale[p+0]=l,this.localScale[p+1]=d,this.localScale[p+2]=h,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?U.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&U.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];U.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++go,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:s,src:i}=e[r];i._localTransformDirty&&(i.updateLocalTransform(),i._localTransformDirty=!1);let o=i.localTransform.elements,n=i.quaternion,a=i.scale,c=s*3,l=s*4,d=this.localPosition,h=this.localRotation,m=this.localScale;(d[c]!==o[12]||d[c+1]!==o[13]||d[c+2]!==o[14]||h[l]!==Math.fround(n.x)||h[l+1]!==Math.fround(n.y)||h[l+2]!==Math.fround(n.z)||h[l+3]!==Math.fround(n.w)||m[c]!==Math.fround(a.x)||m[c+1]!==Math.fround(a.y)||m[c+2]!==Math.fround(a.z))&&(d[c]=o[12],d[c+1]=o[13],d[c+2]=o[14],h[l]=n.x,h[l+1]=n.y,h[l+2]=n.z,h[l+3]=n.w,m[c]=a.x,m[c+1]=a.y,m[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let s=e*3,i=e*4,o=e*3,n=e*16,a=this.localPosition[s+0],c=this.localPosition[s+1],l=this.localPosition[s+2],d=this.localRotation[i+0],h=this.localRotation[i+1],m=this.localRotation[i+2],u=this.localRotation[i+3],p=this.localScale[o+0],f=this.localScale[o+1],v=this.localScale[o+2],g=d+d,y=h+h,x=m+m,b=d*g,T=d*y,w=d*x,B=h*y,S=h*x,_=m*x,C=u*g,D=u*y,k=u*x;r[n+0]=(1-(B+_))*p,r[n+1]=(T+k)*p,r[n+2]=(w-D)*p,r[n+3]=0,r[n+4]=(T-k)*f,r[n+5]=(1-(b+_))*f,r[n+6]=(S+C)*f,r[n+7]=0,r[n+8]=(w+D)*v,r[n+9]=(S-C)*v,r[n+10]=(1-(b+B))*v,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=l,r[n+15]=1}};var ya=new U,vo=new F,bo=new Se,wo=new F;function Co(t,e){if(t instanceof ne)e.add(t.material);else if(t instanceof dt){let s=t.batch.items;for(let i=0;i<s.length;i++)s[i].material&&e.add(s[i].material)}let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i instanceof Mr||Co(i,e)}}function To(t,e){if(typeof e=="function"){let s=new Map;return t.map(i=>{let o=s.get(i);return o||s.set(i,o=e(i)),o})}if(Array.isArray(e))return t.map((s,i)=>e[i]??s);let r=e;return t.map(s=>s.label!==void 0&&r[s.label]||s)}var Mr=class Rr extends V{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof Ht&&(e={source:e});let{source:r,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,hitVolume:c,width:l,height:d,depth:h,parent:m,materials:u,...p}={...Rr.defaultOptions,...G(e)};super({label:"Model3D",...p}),this.source=r,u&&(this._materials=To(r.materials,u));let f=r._descriptor,v=this.skeletons,g={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:i,receiveShadow:o},{nodeMap:y,detachedSkinnedNodes:x}=g;if(f.skins&&f.skins.forEach(b=>{let T=new xo({parent:b.skeletonParent,joints:b.skeletonJoints,inverseBindMatrices:b.inverseBindMatrices,labels:b.skeletonLabels,bindShapeMatrix:b.bindShapeMatrix});if(v.push(T),!!b.skeletonNodes)for(let w=0;w<b.skeletonNodes.length;w++){let B=b.skeletonNodes[w],S=f.nodes?.[B];if(S){let _=S.position,C=S.rotation,D=S.scale;T.setLocalTRS(w,_?.[0]??0,_?.[1]??0,_?.[2]??0,C?.[0]??0,C?.[1]??0,C?.[2]??0,C?.[3]??1,D?.[0]??1,D?.[1]??1,D?.[2]??1)}y[B]={skeleton:T,boneIndex:w}}}),f.scenes&&f.scenes.length>0){let b=f.scenes[f.defaultScene??0];s&&(b=r.scene[s]||b),b.children&&b.children.forEach(T=>{let w=this._createNode(T,g);w.length&&this.addChild(...w)})}else if(f.nodes&&f.nodes.length>0){let b=this._createNode(0,g);b.length&&this.addChild(...b)}for(let[b,T]of x){let w=y[T];(w instanceof V?w:this).addChild(y[b])}if(f.skins)for(let b=0;b<f.skins.length;b++){let T=v[b],w=f.skins[b].skeletonNodes;if(w)for(let B=0;B<w.length;B++){let S=w[B];if(x.has(S))continue;let _=y[S];_ instanceof V&&T.bindContainerBone(B,_)}}Object.keys(r.animations).length&&(this.player=new lo({target:this,animations:r.animations,nodeMap:y,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),l!==void 0&&(this.width=l),d!==void 0&&(this.height=d),h!==void 0&&(this.depth=h),m?.addChild(this)}_createMesh(e,r){let s=this.source.geometries[e.geometry];if(!s)return new V;let i=e.materials||[],o=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=s[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(d,h)=>{let m=i[h],u=new ne({geometry:d,material:this.materials[m],skeleton:o,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:u,index:m}),u};if(s.length===1)return c(s[0],0);let l=new V;return s.forEach((d,h)=>l.addChild(c(d,h))),a&&(l.weights=a),l}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new V;let{type:s,color:i,intensity:o,range:n,coneAngle:a,penumbra:c}=r;return s===0?new ht({color:i,intensity:o}):s===1?new mo({color:i,intensity:o,range:n}):s===2?new po({color:i,intensity:o,range:n,coneAngle:a,penumbra:c}):new V}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new V;let{mode:s,fov:i,near:o,far:n,orthographicSize:a}=r,c=new Nt({mode:s===1?"orthographic":"perspective",fov:i,near:o,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let s=this.source._descriptor,i=s.nodes?.[e];if(!i)return[];let o=i.children?.flatMap(l=>this._createNode(l,r))??[];if(i.isJoint)return o;let n;i.geometry!==void 0?n=this._createMesh(i,r):i.light!==void 0?n=this._createLight(i):i.camera!==void 0?n=this._createCamera(i):n=new V;let a=i.skin!==void 0?s.skins?.[i.skin]:void 0,c=a!==void 0&&i.geometry!==void 0;return c?a.bindShapeMatrix&&(ya.fromArray(a.bindShapeMatrix).decompose(vo,bo,wo),n.position.copyFrom(vo),n.quaternion.copyFrom(bo),n.scale.copyFrom(wo)):(i.position&&n.position.fromArray(i.position),i.scale&&n.scale.fromArray(i.scale),i.rotation&&n.quaternion.fromArray(i.rotation)),i.label&&(n.label=i.label),i.visible===!1&&(n.visible=!1),o.length&&n.addChild(...o),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&To(this.source.materials,e);let r=this.materials;for(let{mesh:s,index:i}of this._builtMeshes){let o=s.parent;for(;o&&o!==this;)o=o.parent;o&&(s.material=r[i])}}static from(e,r){return new Rr({...r,source:e})}unload(){super.unload();let e=new Set;Co(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};var Do={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function So(t,e,r){let s,i=1/0;if(r.type===he.WEBGPU){let n=r.gpu.device.limits;s=n.maxColorAttachments,i=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;s=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>s)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${s}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let o=0;for(let n=0;n<e.length;n++){let a=Do[e[n].format];a&&(o=Math.ceil(o/a[1])*a[1]+a[0])}if(o>i){let n=e.map((a,c)=>{let{label:l,format:d}=a;return`${l??`attachment ${c}`} (${d}, ${Do[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${o} bytes per pixel for its colour textures, over WebGPU's limit of ${i}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var Io=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var Bo=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new ss(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var Gt="depth24plus-stencil8",va=new Ke,ba={target:null,flipY:!1,frame:null},Ar={},Fr=[{texture:z.EMPTY.source}],Lr={texture:z.EMPTY.source},zt={target:null,viewport:new Ke,colorSource:null,depthSource:null};function Er(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var Po=class{_resources=[];_passes=[];_builder;_renderTargetCache=new Bo;_defaultCacheKey={colors:[{texture:z.EMPTY.source}],depth:{texture:z.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&ct(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:Ce.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){ds(r);let s=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:s}),r.clearValue&&(this._clearValueById[s._id]=r.clearValue)}}this._builder=new Io(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&us(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},s={width:0,height:0,format:Gt,label:"cameraTargetDepth"},i=o=>{let{frame:n,source:a}=t.renderTexture;return o.width=Math.max(1,Math.round(n.width*a.resolution)),o.height=Math.max(1,Math.round(n.height*a.resolution)),o};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,i(r))),depth:this._createTransient("depth",()=>(s.antialias=t.renderTexture.source.antialias,i(s))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,s=this._resources[(r?.color??this.sceneColor)._id],i=this._resources[(r?.depth??this.sceneDepth)._id],o=this._liveSource(s,e),n=this._liveSource(i,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==o||a.depthSource!==n){o&&(Fr[0].texture=o),n&&(Lr.texture=n),Ar.colors=o?Fr:void 0,Ar.depth=n?Lr:void 0;let l=this._renderTargetCache.get(Ar);Fr[0].texture=z.EMPTY.source,Lr.texture=z.EMPTY.source,a===null?(a={target:l,viewport:new Ke,colorSource:o,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=l,a.colorSource=o,a.depthSource=n)}let c=(s.kind==="transient"?s.texture:null)??(i.kind==="transient"?i.texture:null);return c?Er(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let s=vt.getOptimalSize(t,e);r.x=t/s.width,r.y=e/s.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,s){let i=r.defaultTarget.colorTexture.source.resolution,o=t.width??r.viewport.width/i,n=t.height??r.viewport.height/i;return s.width=Math.max(1,Math.round(o*e)),s.height=Math.max(1,Math.round(n*e)),s}_describe(t,e){let r=t==="depth",s=e.scaleMode??(r?"nearest":void 0),i={width:0,height:0,format:Gt,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return s&&(i.scaleMode=s),e.antialias&&(i.antialias=!0),o=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,o,i),i.format=e.format??(r?Gt:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),i}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];i.dependsOn.length=0,i.isAnchored=i.record.hasSideEffect,i.attachments=null,i.colorHandles.length=0,i.depthHandle=null,i.sampleAccesses.length=0,i.lastSampleSourceUids.length=0,i.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let s=0;s<this._passes.length;s++){let i=this._passes[s],o=i.record.accesses,n=!1,a=!1;for(let l=0;l<o.length;l++){let d=o[l],h=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let m=t[h]??(t[h]=[]),u=m[m.length-1];u&&u!==i&&!i.dependsOn.includes(u)&&i.dependsOn.push(u),m.push(i),(this._resources[h].kind==="imported"||this._cameraTargetColors.has(h))&&(i.isAnchored=!0)}else{for(let u=0;u<o.length;u++){let p=o[u];if(u!==l&&(p.mode==="write_attachment"||p.mode==="produce")&&p.handle._id===h)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${h}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let m=t[h];if(m)for(let u=0;u<m.length;u++){let p=m[u];p!==i&&!i.dependsOn.includes(p)&&i.dependsOn.push(p)}d.mode==="sample"&&(i.sampleAccesses.push(d),i.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[h].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?i.colorHandles.push(d.handle):i.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,i.depthHandle=d.handle,a=!0;else continue;this._resources[h].kind==="transient"&&(e[h]??=i)}if(!n)continue;let c={};if(i.colorHandles.length>0){let l=[];for(let d=0;d<i.colorHandles.length;d++)l.push({texture:z.EMPTY.source});c.colors=l}i.depthHandle!==null&&(c.depth={texture:z.EMPTY.source},a&&(c.depthReadOnly=!0)),i.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];for(let o=0;o<i.sampleAccesses.length;o++){let n=i.sampleAccesses[o],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let u=0;u<this._passes.length;u++){let p=this._passes[u];(p.pass.condition?.(t)??!0)&&(p.candidateTick=e,r.push(p))}if(r.length===0)return;let s=this._resolveStack;s.length=0;for(let u=0;u<r.length;u++){let p=r[u];p.isAnchored&&(p.neededTick=e,s.push(p))}for(;s.length>0;){let u=s.pop().dependsOn;for(let p=0;p<u.length;p++){let f=u[p];f.candidateTick!==e||f.neededTick===e||(f.neededTick=e,s.push(f))}}for(let u=0;u<this._passes.length;u++){let p=this._passes[u];p.neededTick===e&&this._activePasses.push(p)}let i=this._activePasses.length;for(;this._acquireAt.length<i;)this._acquireAt.push([]),this._releaseAt.push([]);for(let u=0;u<i;u++)this._acquireAt[u].length=0,this._releaseAt[u].length=0,this._activePasses[u].copyCameras.length=0,this._activePasses[u].finishedColors.length=0,this._activePasses[u].depthResolves.length=0,this._activePasses[u].resolvesColor=!1;let o=this._resources.length;this._firstUseByResId.length<o&&(this._firstUseByResId=new Int32Array(o),this._lastUseByResId=new Int32Array(o),this._firstWriterByResId=new Int32Array(o),this._lastWriterByResId=new Int32Array(o),this._lastWrittenHandleByResId.length=o,this._depthResolvedAtByResId=new Int32Array(o));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,d=this._lastWrittenHandleByResId,h=this._depthResolvedAtByResId;n.fill(-1,0,o),a.fill(-1,0,o),c.fill(-1,0,o),l.fill(-1,0,o),h.fill(-1,0,o);for(let u=0;u<i;u++){let p=this._activePasses[u].record.accesses;for(let f=0;f<p.length;f++){let v=p[f],g=v.handle._id,y=this._resources[g];if(y.kind==="transient"&&(n[g]===-1&&(n[g]=u),a[g]=u),v.mode==="write_attachment"||v.mode==="produce")c[g]===-1&&(c[g]=u),l[g]=u,y.type==="color"&&(d[g]=v.handle);else if(v.mode==="sample"&&v.handle._kind==="depth"&&y.kind==="transient"&&l[g]!==-1&&y.describe(t).antialias){let x=l[g],b=this._depthResolveByResId[g]._id;h[g]!==x&&(h[g]=x,this._activePasses[x].depthResolves.push(v.handle),n[b]===-1&&(n[b]=x)),a[b]=u}else v.mode==="sample"&&v.handle._kind==="color"&&y.kind==="transient"&&l[g]!==-1&&!this._activePasses[l[g]].resolvesColor&&y.describe(t).antialias&&(this._activePasses[l[g]].resolvesColor=!0)}}for(let u=0;u<o;u++){let p=n[u];p!==-1&&(this._acquireAt[p].push(u),this._releaseAt[a[u]].push(u));let f=l[u];f!==-1&&this._resources[u].type==="color"&&this._activePasses[f].finishedColors.push(d[u])}let m=this._camerasSeen;m.clear();for(let u=i-1;u>=0;u--){let p=this._activePasses[u],f=p.pass.camera;if(!f?.renderTexture||m.has(f))continue;let v=this._cameraTarget(f);l[v.color._id]===u&&(m.add(f),p.copyCameras.push(f),p.finishedColors.push(v.texture))}}prepareCameras(t){fr(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(Hs(r,t),fr(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,s=this._savedBind=e.renderTarget.getBindState(this._savedBind),i=s.target,o=!!s.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,o),c=a!==(e.type===he.WEBGL);t.defaultFrontFaceInverted=a;for(let l=0;l<this._activePasses.length;l++)this._activePasses[l].pass.prepare?.(t);for(let l=0;l<this._activePasses.length;l++){let d=this._activePasses[l],{pass:h}=d,m=this._acquireAt[l];for(let _=0;_<m.length;_++){let C=this._resources[m[_]],D=C.describe(t),k=vt.getOptimalTexture(D);D.label&&(k.source.label=D.label),C.texture=k}let{target:u,flipY:p,frame:f}=this._resolveTarget(d,l,t,c,o);if(u===t.defaultTarget)t.activeTarget!==u&&(n.target=i,n.clear=Ce.NONE,n.frame=Oe(t.view3d.camera).frame,n.flipY=o,e.renderTarget.bind(n),t.activeTarget=u,t.activeViewport=t.viewport);else if(u!==null&&u!==t.activeTarget){let _=this._resolveClear(d,l);if(n.target=u,n.clear=_,n.frame=f??void 0,n.flipY=p,e.renderTarget.bind(n),(_&Ce.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=u,f){let C=(u.colorTexture?.source??u.depthStencilTexture.source).resolution;t.activeViewport=Er(f,C,va)}}let v=d.sampleAccesses,g=d.lastSampleSourceUids;for(let _=0;_<v.length;_++){let C=v[_],D=C.binding,k=C.handle;k._kind==="depth"&&this._depthResolvedAtByResId[k._id]!==-1&&(k=this._depthResolveByResId[k._id]);let I=this._bindResource(k,t);D.group.setResource(I,D.slot),D.styleSlot!==void 0&&D.group.setResource(I.style,D.styleSlot);let O=I,P=O?.source?.uid??O?.uid??-1;if(P!==g[_]&&(g[_]=P,e.type===he.WEBGPU&&h.bit!==void 0)){let R=t.view3d._meshBatches;for(let M=0;M<R.length;M++){let L=R[M].drawLists[h.bit];L&&L.gpuData.bundleDirtyId++}}}let y=u!==null&&h.camera&&h.camera!==t.view3d.camera?h.camera:null,x=y&&Us(y,t,t.activeViewport,this.resolution);if(y===null)h.render(t);else if(x){let _=t.activeViewport;r.setViewport(x),t.activeViewport=x,h.render(t),t.activeViewport=_,r.setViewport(_)}let b=d.depthResolves;for(let _=0;_<b.length;_++)this._resolveDepth(d,b[_],u,r,t);let T=b.length>0;!T&&d.resolvesColor&&(r.resolveColor(),T=!0);let w=d.copyCameras;for(let _=0;_<w.length;_++){let C=w[_],D=C.renderTexture,k=this._drawTarget(C,t),I=D.source.format;this._cameraTargetFormat(C)===I?r.copyColor(k,D,t):(!T&&k.target.colorTexture.source.antialias&&(r.resolveColor(),T=!0),r.outputColor(k,D,t,ct(I)?null:t.view3d.toneMapping))}let B=d.finishedColors;for(let _=0;_<B.length;_++){let C=B[_],D=this.getTexture(C,t).source;!T&&D.antialias&&this._resources[C._id].kind==="transient"&&!this._cameraTargetColors.has(C._id)&&(r.resolveColor(),T=!0),D.autoGenerateMipmaps&&r.generateMips(C,t)}let S=this._releaseAt[l];for(let _=0;_<S.length;_++){let C=this._resources[S[_]];vt.returnTexture(C.texture),C.texture=null}}e.renderTarget.bind(s),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let s=this._resources[t._id];return s.cachedDepthViewSource!==r&&(s.cachedDepthView?.destroy(),s.cachedDepthView=new os(r,{aspect:"depth-only"}),s.cachedDepthViewSource=r),s.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let s=r.getter(e);if(s instanceof z)return s;let i=s.source;return(!r.cachedTexture||r.cachedTexture.source!==i)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new z({source:i})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let s=this._passes[r];if(s.colorHandles.length<2)continue;let i=[];for(let o=0;o<s.colorHandles.length;o++){let n=this._resources[s.colorHandles[o]._id];i.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}So(s.pass.name,i,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],s={width:0,height:0,format:Gt,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",i=>{let o=r.describe(i);return s.width=o.width,s.height=o.height,s.format=o.format,s.label??=`${o.label??"depthTransient"}Resolve`,s})}_resolveDepth(t,e,r,s,i){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:o,source:n}=this.getTexture(e,i),a=this.getTexture(this._depthResolveByResId[e._id],i);zt.target=r,Er(o,n.resolution,zt.viewport),s.copyDepth(zt,a,i),zt.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,s,i){let o=ba,n=t.attachments;if(n===null)return o.target=null,o.flipY=i,o.frame=null,o;let a=t.colorHandles,c=!1,l=null,d=i;if(n.colors)for(let h=0;h<a.length;h++){let m=a[h]._id,u=this._resources[m],p=this._attachmentSource(u,r);l===null&&u.kind==="transient"&&(l=u.texture.frame,d=this._cameraTargetColors.has(m)?i:s),n.colors[h].texture!==p&&(n.colors[h].texture=p,c=!0)}if(t.depthHandle!==null){let h=this._resources[t.depthHandle._id],m=this._attachmentSource(h,r);l===null&&h.kind==="transient"&&(l=h.texture.frame,d=s),n.depth.texture!==m&&(n.depth.texture=m,c=!0)}return o.flipY=d,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),o.target=t.cachedTarget,n.colors&&o.target!==r.defaultTarget&&this._setColorAttachments(o.target,t,e),o.frame=l,o}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:s,source:i}=this.getTexture(t,e),o=.5/i.pixelWidth,n=.5/i.pixelHeight;r[0]=o,r[1]=n,r[2]=s.width/i.pixelWidth-o,r[3]=s.height/i.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,s=this._defaultCacheKey;s.colors[0].texture===e&&s.depth.texture===r||(s.colors[0].texture=e,s.depth.texture=r,this._renderTargetCache.addToCache(s,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let s=t.colorAttachments,i=s.length>1;for(let o=0;o<s.length;o++){let n=s[o],a=e.colorHandles[o]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),i){let l=this._effectiveLoadOp(a,r);n.loadOp!==l&&(n.loadOp=l)}}}_resolveClear(t,e){let r=t.record.accesses,s=!1,i=!1;for(let o=0;o<r.length;o++){let n=r[o];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?s=!0:n.handle._kind==="depth"&&(i=!0))}return s&&i?Ce.ALL:s?Ce.COLOR:i?Ce.DEPTH:Ce.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,s=e.uid,i=r?r.uid:-1,o=this._lastColorUid!==-1&&s!==this._lastColorUid,n=this._lastDepthUid!==-1&&i!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(o||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=z.EMPTY.source,this._defaultCacheKey.depth.texture=z.EMPTY.source),this._lastColorUid=s,this._lastDepthUid=i,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let s=e[r];if(this._resources[s.handle._id].kind!=="transient")continue;let i=s.binding,o=s.handle._kind==="depth"?Bt:z.EMPTY.source;i.group.setResource(o,i.slot),i.styleSlot!==void 0&&i.group.setResource(z.EMPTY.source.style,i.styleSlot)}}}};var ko={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},Vr={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},Ro=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,Mo={vertex:Ro,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},Ao={vertex:Ro,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function Fo(){let e=[],r=s=>{let i=[0,1,2,0,2,3];for(let o=0;o<i.length;o++){let n=s[i[o]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new je({attributes:{aPosition:e}})}function Lo(){let t=new Ct;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var Eo=`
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
`,wa={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Eo}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:Mo},Ta={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Eo}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:Ao},Vo=class extends ee{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:A.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=Fo(),this._state=Lo(),this._cubeBindGroup=new We({uCube:at.source,uCubeSampler:at.source.style}),this._gradientUniforms=new Tt({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new We({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let s,i,o,n=null;r instanceof de?(s=ko,n=Bs(!ct(r.source.format)),i=wa,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),o=this._cubeBindGroup):(s=Vr,i=Ta,typeof r=="number"?(Pe(this._skyColor,0,se.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):Gs(r,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==s||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[s];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,i),this._cachedToneBit=a,this._cachedBackgroundBit=s,this._cachedDecodeBit=n,s===Vr&&(this._cubeBindGroup.setResource(at.source,"uCube"),this._cubeBindGroup.setResource(at.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Oe(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var Me=class extends ee{_forward;cullResults=new zs;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&A.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let s=e[r].drawLists[this.bit];if(s&&s.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var Oo=class extends Me{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:A.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var No=class extends ee{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:A.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var Uo=class extends ee{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:A.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===he.WEBGL&&!r.backBuffer.useBackBuffer&&ue(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var Ho=class extends ee{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:A.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var Go=class extends Me{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:A.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var zo=class extends Me{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:A.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var qo=class extends Me{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:A.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var Ca=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function Ko(t,e){return e==="rgba8unorm"&&t.type===he.WEBGL?!1:Ca.has(e)}var Wo={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},jo={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},$o={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},Yo={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},Xo={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},Qo={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var en={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},Jo=new WeakMap,Da=0;function Sa(t,e){let r=Jo.get(t);if(r)return r;let s=Object.create(null);if(e)for(let i in e.uniformStructures)s[i]=e.uniformStructures[i].type;return r={name:`effectFragment:${Da++}`,bindings:{fx:s},gpu:{header:t.gpu},gl:{header:t.gl}},Jo.set(t,r),r}function Ia(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=z.WHITE.source,r.uTextureSampler=new lr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=z.WHITE.source,r.uTexture2Sampler=new lr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=Bt);let s=new We(r);return{group:s,color:e.color?{group:s,slot:"uTexture"}:null,color2:e.color2?{group:s,slot:"uTexture2"}:null,depth:e.depth?{group:s,slot:"uFxDepthTexture"}:null}}var Zo=[0,0,1,1],qt=class extends ee{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:A.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new Ct;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=Ia(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new Tt({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(Zo),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(Zo),type:"vec4<f32>"}}),this._fxhBindGroup=new We({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Oe(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(Is(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=Oe(e).projection.elements,s=this._fxhUniforms.uniforms.uFxClip;s[0]=e.near,s[1]=e.far,s[2]=r[0],s[3]=this._isWebGL?r[5]:-r[5];let i=this._fxhUniforms.uniforms.uFxTexel;i[0]=1/t.activeViewport.width,i[1]=1/t.activeViewport.height;let o=t.renderer.renderTarget.isFrontFaceInverted();i[2]=(this._isWebGL?0:1)^(o!==t.defaultFrontFaceInverted?1:0),i[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[Wo];this._reads.color&&t.push(jo),this._reads.color2&&t.push($o),this._reads.depth&&t.push(this._isWebGL?Xo:Yo),t.push(Sa(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,Qo)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var tn=class extends qt{constructor(t){super({renderer:t.renderer,label:"output",fragment:en,reads:{color:t.source},writes:t.writes??null,extraBits:qs(t.toneMapping)})}};var rn=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var sn=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Or=class extends rn{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,s){t.uniforms[e][r]=s,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let s=sn.test(r.gpu)||sn.test(r.gl);t.addPass(new qt({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:s?t.sceneDepth:void 0},writes:e.output}))}};function on(t,e){let r=e.passes?.filter(_=>_.enabled)??[],s=r.filter(_=>_.stage==="beforeOpaque"),i=r.filter(_=>_.stage==="afterOpaque"),o=r.filter(_=>_.stage==="afterTransparent"),n=r.filter(_=>_.stage==="beforeToneMapping"),a=r.filter(_=>_.stage==="afterToneMapping");Ba(t,n,a);let c=n.length>0,l=e.toneMapping,d=c&&l!=="custom"?l:void 0,h=ms(e.passes??[],e.sceneOutputs),m=n.length+a.length,u=(e.composite??!1)||m>0||h.length>0,p=d||u&&m===0?["outputPass"]:[],f=[...n,...p,...a],v=f[0],g=v instanceof Or&&v.inputMips,y=t.view.antialias&&h.every(_=>Ko(t,_.format)),x=new Po({globalTextureBindings:e.globalTextureBindings,defaultColor:_=>_.defaultTarget.colorTexture,defaultDepth:_=>_.defaultTarget.depthStencilTexture,sceneColor:u?{antialias:y,autoGenerateMipmaps:g,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:u?{antialias:y,label:"sceneDepth"}:void 0,sceneOutputs:h}),b=x.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),T=x.createDepth({label:"opaqueDepthCopy"}),w={renderer:t,opaqueColor:b,opaqueDepth:T},B=Pa(x,t);for(let _ of s)_.build(x,w);x.addPass(new Ho({renderer:t,attachedOutputs:h})),x.addPass(new Vo({renderer:t,attachedOutputs:h})),x.addPass(new Go({renderer:t,attachedOutputs:h}));for(let _ of i)_.build(x,w);x.addPass(new No({renderer:t,opaqueDepthHandle:T})),x.addPass(new Uo({renderer:t,opaqueColorHandle:b})),x.addPass(new zo({renderer:t,opaqueColorHandle:b,attachedOutputs:h})),x.addPass(new Oo({renderer:t,opaqueColorHandle:b,opaqueDepthHandle:T})),x.addPass(new qo({renderer:t,attachedOutputs:h}));for(let _ of o)_.build(x,w);let S=x.sceneColor;for(let _=0;_<f.length;_++){let C=f[_],D=f[_+1],k=D===void 0?null:x.createColor({autoGenerateMipmaps:D!=="outputPass"&&D.inputMips,format:d&&_>=n.length?"rgba8unorm":void 0,label:"effectChain"});C==="outputPass"?x.addPass(new tn({renderer:t,source:S,toneMapping:d,writes:k})):C.build(x,{...w,input:S,output:k}),k&&(S=k)}return x.compile(),{graph:x,handles:{opaqueColor:b,opaqueDepth:T,shadowMap:B}}}function Ba(t,e,r){for(let s of[...e,...r])if(!(s instanceof Or))throw new Error(`${s.constructor.name}: the '${s.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&Ps(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function Pa(t,e){let r,s=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:s}),t.addPass(r),s}var ka=new Y,Ra=new W;function Nr(t,e,r){let{center:s,radius:i}=Ra.setFromBox(e.getLocalBounds(ka)),o=i>0?i:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),l=o/Math.sin(Math.min(c,a));t.near=l/100,t.far=l*100,t.position.set(s.x,s.y,s.z+l)}var nn=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var Ma={linear:Ai,exponential:Mi,exp2:Ri},Aa=-1,an=new gt,Je=new _t,Ze=new U,ge=new U,ce=new F,Fa=new Ue,Hr=class Ur extends ts{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new Jr({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=kt.none;_fog=null;_fogBit=null;_environment=null;_envBit=Tr;_meshSlots=new nn;meshes=new $e("_allMeshIndex");_skinnedMeshes=new $e("_skinnedMeshIndex");_morphedMeshes=new $e("_morphedMeshIndex");_sceneBatch=new Ot({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new Bi;_shadowDataList=new Li;_hasShadows=!1;_bonePit=new Ti;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:s,width:i,height:o,anchor:n,shadowQuality:a,shadowFilter:c,environment:l,background:d,toneMapping:h,exposure:m,fog:u,cull:p,composite:f,resolution:v,graph:g,passes:y,parent:x,autoResize:b,...T}={...Ur.defaultOptions,...G(e)};this.events=new $i(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=l??null,this.background=d??null,this._toneMapping=h,this.exposure=m,this._composite=f??!1,this.resolution=v??"inherit",this._buildGraph=g,y&&(this._passes=y.slice()),u&&(this.fog=u),this.anchor=n,this._width=i,this._height=o,this.autoResize=b,this.root=r??new V,this._attach(this.root),this._sceneBatch.cull=p??"gpu",this.camera=s??new Nt,Object.assign(this,T),x?.addChild(this)}static from(e,r={}){let{scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c,light:l,...d}=r,h=new Mr({source:e,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c}),m=d.camera??h.cameras[0],u=new Ur({...d,root:h,camera:m});return m||(u.autoResize?u._frameOnResize=!0:Nr(u.camera,h,u.width/u.height)),l!==!1&&!u.lights.length&&u.camera.addChild(new ht),u}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,Nr(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,s=!1){let i=this._camera;if(i.getGlobalTransform(ge,s),ge.getInverse(ge),ce.copyFrom(e).applyAffineMatrix4(ge),i.mode==="perspective"&&ce.z>=0)return null;let o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=i.viewport,h=l*o,m=d*n;return!(h>0)||!(m>0)?(ue("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(i.computeProjection(h/m,Ze),ce.applyMatrix4(Ze),Je.x=(a-this._anchor.x)*o+(ce.x*.5+.5)*h,Je.y=(c-this._anchor.y)*n+(.5-ce.y*.5)*m,this.getGlobalTransform(an,s).apply(Je,r))}screenToRay(e,r=new Ue,s=!1){let i=this._camera,o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=i.viewport,h=l*o,m=d*n;if(!(h>0)||!(m>0))return ue("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(an,s).applyInverse(e,Je);let u=(Je.x-(a-this._anchor.x)*o)/h*2-1,p=1-(Je.y-(c-this._anchor.y)*n)/m*2;return i.computeProjection(h/m,Ze),Ze.getInverse(Ze),ce.set(u,p,Aa).applyMatrix4(Ze),i.getGlobalTransform(ge,s),i.mode==="perspective"?(ge.extractPosition(r.origin),ce.applyAffineMatrix4(ge),r.direction.copyFrom(ce).subtract(r.origin).normalize()):(ce.z=0,ce.applyAffineMatrix4(ge,r.origin),r.direction.set(0,0,-1).transformDirection(ge)),r}screenToWorld(e,r,s,i=!1){let o=this.screenToRay(e,Fa,i);return typeof r=="number"?o.at(r,s):o.intersectPlane(r,s)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=kt[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?Ma[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?Tr:e instanceof de?Pi:ki;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof de||typeof e=="object"&&"skyColor"in e?e:se.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let s=0;s<e.length;s++){let i=e[s];if(!(!i._worldVisible||i.type==="ambient")){if(r>=32)return;if(r++,!!i.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let s=this._meshBatches[r],i=s.items;for(let o=0;o<i.length;o++)i[o]._batchDirty=!0;if(s._dirtyIndices){for(let o=0;o<i.length;o++)s._dirtyIndices[o]=o;s._dirtyCount=i.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,s=this._height,{x:i,y:o}=this._anchor;e.minX=-i*r,e.maxX=e.minX+r,e.minY=-o*s,e.maxY=e.minY+s}_attach(e,r=Qe(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let s=e._eventMode,i=s==="none"||!e._interactiveChildren||r===0?0:s==="static"||s==="dynamic"?2:r,o=e.children;for(let n=0;n<o.length;n++)this._attach(o[n],i);e instanceof dt?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof ne?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof pe&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&s!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let s=0;s<r.length;s++)this._detach(r[s]);if(e instanceof dt){let s=this._meshBatches.indexOf(e.batch);s>0&&(this._meshBatches.splice(s,1),this._meshBatchesDirtyId++)}else if(e instanceof ne){let s=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(s,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof pe){let s=this.lights.indexOf(e);s>-1&&this.lights.splice(s,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,s){let i=this.resolution==="inherit"?s:this.resolution,o=this._composite||i!==s;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:o,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):on(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:kt[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===A.NONE)continue;let l=this.passByBit[c.bit];if(c.camera){if(l)continue}else if(l&&!l.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===A.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?s:i}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof ne&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),Ie(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let s=this._morphedMeshes.items;for(let i=0;i<s.length;i++){let o=s[i]._morph;o._store?.freeSlot(o)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};var cn=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],s=r.times[r.times.length-1];s>t&&(t=s)}return t}};function La(t,e,r){let s=0,i=r;for(;i-s>1;){let o=s+i>>1;t[o]<=e?s=o:i=o}return s}var et=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let s=this.valueSize;for(let i=0;i<s;i++)t[i]+=(e[i]-t[i])*r}evaluate(t,e,r){let s=this.times,i=this.values,o=s.length,n=this.valueSize;if(t<=s[0]){if(this.interpolation==="CUBICSPLINE"){let h=n;for(let m=0;m<n;m++)r[m]=i[h+m]}else for(let h=0;h<n;h++)r[h]=i[h];return 0}if(t>=s[o-1]){if(this.interpolation==="CUBICSPLINE"){let h=(o-1)*3*n+n;for(let m=0;m<n;m++)r[m]=i[h+m]}else{let h=(o-1)*n;for(let m=0;m<n;m++)r[m]=i[h+m]}return o-2}for(s[e]>t&&(e=La(s,t,e));e<o-1&&s[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let h=e*n;for(let m=0;m<n;m++)r[m]=i[h+m];return e}let c=s[e],l=s[a]-c,d=(t-c)/l;return this.interpolate(e,a,d,l,r),e}interpolate(t,e,r,s,i){let o=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,l=e*a,d=r*r,h=d*r,m=3*d-2*h,u=h-d,p=1-m,f=u-d+r;for(let v=0;v<n;v++){let g=o[c+n+v],y=o[c+n*2+v]*s,x=o[l+v]*s,b=o[l+n+v];i[v]=p*g+f*y+m*b+u*x}}else{let a=t*n,c=e*n;for(let l=0;l<n;l++){let d=o[a+l],h=o[c+l];i[l]=d+(h-d)*r}}}};var ln=class extends et{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let s=t[0],i=t[1],o=t[2],n=t[3],a=e[0],c=e[1],l=e[2],d=e[3];s*a+i*c+o*l+n*d<0&&(a=-a,c=-c,l=-l,d=-d),t[0]=s+(a-s)*r,t[1]=i+(c-i)*r,t[2]=o+(l-o)*r,t[3]=n+(d-n)*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);let o=i[0],n=i[1],a=i[2],c=i[3],l=1/Math.sqrt(o*o+n*n+a*a+c*c);i[0]*=l,i[1]*=l,i[2]*=l,i[3]*=l}else Se.slerpFlat(i,0,this.values,t*4,this.values,e*4,r)}};var Kt=class extends et{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);return}let o=this.values,n=t*3,a=e*3,c=o[n],l=o[n+1],d=o[n+2];i[0]=c+(o[a]-c)*r,i[1]=l+(o[a+1]-l)*r,i[2]=d+(o[a+2]-d)*r}};var hn=["right","left","top","bottom","front","back"],dn={extension:{type:re.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return De(t,".cubemap")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=await Promise.all(hn.map(async c=>{let l=i+s[c];return[c,await r.load({src:l,parser:"texture"})]})),n=Object.fromEntries(o),a=wt.basename(t,".cubemap");return de.from({faces:n,label:a})},async unload(t,e,r){let s=t.source.faces,i=hn.map(o=>s[o]._sourceOrigin);t.destroy(!0),await r.unload(i)}};var Wt={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function jt(t,e){if(e!==3)return t;let r=t.constructor,s=t.length/3,i=new r(s*4),o=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<s;n++){let a=n*3,c=n*4;i[c]=t[a],i[c+1]=t[a+1],i[c+2]=t[a+2],i[c+3]=o}return i}var Gr={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var Ea="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Va;function un(){return Va??=URL.createObjectURL(new Blob([Ea],{type:"text/javascript;charset=utf-8"}))}var xe,Oa=0,$t={},tt={};function mn(t){for(let e in tt)tt[e](new Error(`Draco worker: ${t}`)),delete $t[e],delete tt[e];xe?.terminate(),xe=void 0}function Na(){return xe||(xe=new Worker(un()),xe.onmessage=t=>{let{id:e,success:r,indices:s,attributes:i,error:o}=t.data;r&&s&&i?$t[e]?.({indices:s,attributes:i}):tt[e]?.(new Error(o??"Draco decode failed")),delete $t[e],delete tt[e]},xe.onerror=t=>mn(t.message||"uncaught error"),xe.onmessageerror=()=>mn("message deserialization failed"),xe.postMessage({type:"init",jsUrl:Gr.jsUrl,wasmUrl:Gr.wasmUrl})),xe}function fn(t,e){let r=Na(),s=Oa++;return new Promise((i,o)=>{$t[s]=i,tt[s]=o,r.postMessage({type:"decode",id:s,bufferViewBytes:t,attributeIds:e},[t])})}async function pn(t,e,r,s){let i=t.bufferViews[s.bufferView],o=e[i.buffer],n=i.byteOffset??0,a=o.slice(n,n+i.byteLength),c={},l=Object.keys(s.attributes);for(let m=0;m<l.length;m++){let u=l[m],p=r.attributes[u];if(p===void 0)continue;let f=t.accessors[p];c[u]={dracoId:s.attributes[u],componentType:f.componentType}}let d=await fn(a,c),h={indices:d.indices};for(let m=0;m<l.length;m++){let u=l[m];if(!d.attributes[u])continue;let p=Wt[u];if(p){let f=d.attributes[u];h[p]=p==="colors"||p==="colors1"?jt(f,t.accessors[r.attributes[u]].type==="VEC3"?3:4):f}else ue(`pixijs-3d-custom-attribute-${u}`,`[@pixi/3d] custom attribute ${u} skipped`)}return h}var zr;function Ua(){return zr||(zr=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),zr}async function _n(t,e){let r=t.bufferViews;if(!r)return;let s=await Ua();await Promise.all(r.map(async i=>{let o=i.extensions?.EXT_meshopt_compression??i.extensions?.KHR_meshopt_compression;if(!o)return;let n=e[o.buffer],a=new Uint8Array(n,o.byteOffset??0,o.byteLength),c=await s.decodeGltfBufferAsync(o.count,o.byteStride,a,o.mode,o.filter??"NONE"),l=e.length;e.push(c.buffer),i.buffer=l,i.byteOffset=0,i.byteLength=o.count*o.byteStride,delete i.extensions?.EXT_meshopt_compression,delete i.extensions?.KHR_meshopt_compression}))}async function Yt(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await _n(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let s=new Map,i=[];for(let o=0;o<r.length;o++){let n=r[o].buffer;s.has(n)||(s.set(n,i.length),i.push(e[n]))}for(let o=0;o<r.length;o++)r[o].buffer=s.get(r[o].buffer);e.length=0;for(let o=0;o<i.length;o++)e.push(i[o])}var Ha={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Ga={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},Xt={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function gn(t){let e=Ha[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=Ga[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let s=t.componentType===5126,i=e===3?s?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${i}`}var qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},za={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},xn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function ye(t,e,r,s=!1){let i=t.accessors[r];if(i.sparse)return qa(t,e,r);let o=t.bufferViews[i.bufferView],n=e[o.buffer],a=i.componentType,c=qr[a],l=xn[i.type],d=(o.byteOffset??0)+(i.byteOffset??0),h=za[a],m=l*h,u=o.byteStride??m,p=i.count;if(u===m){let b=new c(n,d,p*l);return s?b.slice():b}let f=new c(n),v=d/h,g=u/h,y=new c(p*l),x=0;for(let b=0;b<p;b++){let T=v+b*g;for(let w=0;w<l;w++)y[x++]=f[T+w]}return y}function qa(t,e,r){let s=t.accessors[r],i=s.sparse,o=s.componentType,n=qr[o],a=xn[s.type],c=s.count*a,l=new n(c);if(s.bufferView!==void 0){let f=t.bufferViews[s.bufferView],v=(f.byteOffset??0)+(s.byteOffset??0);l.set(new n(e[f.buffer],v,c))}let d=t.bufferViews[i.indices.bufferView],h=qr[i.indices.componentType],m=new h(e[d.buffer],(d.byteOffset??0)+(i.indices.byteOffset??0),i.count),u=t.bufferViews[i.values.bufferView],p=new n(e[u.buffer],(u.byteOffset??0)+(i.values.byteOffset??0),i.count*a);if(a===3)for(let f=0;f<i.count;f++){let v=m[f]*3,g=f*3;l[v]=p[g],l[v+1]=p[g+1],l[v+2]=p[g+2]}else for(let f=0;f<i.count;f++){let v=m[f]*a,g=f*a;for(let y=0;y<a;y++)l[v+y]=p[g+y]}return l}var Ka={translation:Kt,rotation:ln,scale:Kt},Wa={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function vn(t,e,r){t.animations&&t.animations.forEach((s,i)=>{let o=[];s.channels.forEach(a=>{let c=s.samplers[a.sampler],l=a.target,d=ja(l,c,t,e);d&&o.push(d)});let n=s.name||`anim_${i}`;r.animations[n]=new cn({label:n,tracks:o})})}function yn(t,e,r){let s=ye(t,e,r);if(s instanceof Float32Array)return s;let i=t.accessors[r],o=s,n=new Float32Array(o.length);if(i.normalized===!0){let a=Xt[i.componentType]??1;if(i.componentType===5120||i.componentType===5122)for(let c=0;c<o.length;c++){let l=o[c]*a;n[c]=l<-1?-1:l}else for(let c=0;c<o.length;c++)n[c]=o[c]*a}else n.set(o);return n}function ja(t,e,r,s){let i=yn(r,s,e.input),o=yn(r,s,e.output),n=`${t.node.toString()}.${Wa[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=i.length>0?o.length/i.length:1,l=a==="CUBICSPLINE"?c/3:c;return new et({label:n,times:i,values:o,interpolation:a,valueSize:l})}return new(Ka[t.path]??Kt)({label:n,times:i,values:o,interpolation:a})}function bn(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let i=r.perspective;return{fov:i.yfov*ft,near:i.znear,far:i.zfar,mode:0}}let s=r.orthographic;return{orthographicSize:s.xmag,near:s.znear,far:s.zfar,mode:1}})}var Kr={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var wn=class extends Ve{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new It({});let e=[Kr,Ne,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[Kr,Ne];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(lt),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};function $a(t){let e=t.pbrMetallicRoughness,r=t.extensions,s=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let i of s){let o=i?.extensions?.KHR_texture_transform;if(o)return o}}var Qt=new Set;function $(t,e,r){if(!e)return;let s=e.texCoord??0;if(s!==0){let o=`binding:${t}:${s}`;Qt.has(o)||(Qt.add(o),N(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${s}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let i=e.extensions?.KHR_texture_transform?.texCoord;if(i!==void 0&&i!==s){let o=`transform:${t}:${i}`;Qt.has(o)||(Qt.add(o),N(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${s}, transform=${i}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function Ya(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;$("baseColorTexture",r?.baseColorTexture,e),$("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),$("normalTexture",t.normalTexture,e),$("occlusionTexture",t.occlusionTexture,e),$("emissiveTexture",t.emissiveTexture,e),$("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),$("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),$("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),$("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),$("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),$("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),$("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),$("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),$("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),$("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function Xa(t){let e=t.name??"<unnamed>";$("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function Tn(t){let[e,r]=t.offset??[0,0],[s,i]=t.scale??[1,1],o=t.rotation??0,n=Math.cos(o),a=Math.sin(o);return new gt(s*n,s*a,-i*a,i*n,e,r)}function Cn(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function Ae(t){return[Be(t[0]),Be(t[1]),Be(t[2])]}function Qa(t,e){Xa(t);let r={alphaMode:Cn(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},s=t.pbrMetallicRoughness;s?.baseColorFactor!==void 0&&(r.baseColor=Ae(s.baseColorFactor),r.alpha=s.baseColorFactor[3]),s?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[s.baseColorTexture.index]);let i=s?.baseColorTexture?.extensions?.KHR_texture_transform;return i&&(r.uvTransform=Tn(i)),new wn(r)}function Ja(t,e){Ya(t);let r={alphaMode:Cn(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let h={color:Ae(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(h.texture=e.textures[t.emissiveTexture.index]),r.emissive=h}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let h=t.pbrMetallicRoughness;h.baseColorFactor!==void 0&&(r.baseColor=Ae(h.baseColorFactor),r.alpha=h.baseColorFactor[3]),h.metallicFactor!==void 0&&(r.metallic=h.metallicFactor),h.roughnessFactor!==void 0&&(r.roughness=h.roughnessFactor),h.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[h.baseColorTexture.index]),h.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[h.metallicRoughnessTexture.index])}let s=$a(t);s&&(r.uvTransform=Tn(s));let i=t.extensions?.KHR_materials_transmission;if(i){let h={factor:i.transmissionFactor??0};i.transmissionTexture&&(h.texture=e.textures[i.transmissionTexture.index]);let m=t.extensions?.KHR_materials_volume;m&&(h.thickness=m.thicknessFactor??0,h.attenuationDistance=m.attenuationDistance??1/0,h.attenuationColor=Ae(m.attenuationColor??[1,1,1]),m.thicknessTexture&&(h.thicknessTexture=e.textures[m.thicknessTexture.index])),r.transmission=h,((h.factor??0)>0||h.texture!==void 0)&&r.alphaMode!=="opaque"&&(N(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let o=t.extensions?.KHR_materials_ior;o&&(r.ior=o.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let h={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},m=n.iridescenceTexture?.index,u=n.iridescenceThicknessTexture?.index;m!==void 0&&(h.texture=e.textures[m]),u!==void 0&&(h.thicknessTexture=e.textures[u]),r.iridescence=h,m!==void 0&&u!==void 0&&m!==u&&N(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let h={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(h.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(h.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(h.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(h.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=h}let c=t.extensions?.KHR_materials_sheen;if(c){let h={color:Ae(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},m=c.sheenColorTexture?.index,u=c.sheenRoughnessTexture?.index;m!==void 0&&(h.texture=e.textures[m]),u!==void 0&&(h.roughnessTexture=e.textures[u]),r.sheen=h,m!==void 0&&u!==void 0&&m!==u&&N(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=t.extensions?.KHR_materials_specular;if(l){let h={factor:l.specularFactor??1,color:Ae(l.specularColorFactor??[1,1,1])},m=l.specularColorTexture?.index,u=l.specularTexture?.index;m!==void 0&&(h.colorTexture=e.textures[m]),u!==void 0&&(h.texture=e.textures[u]),r.specular=h,m!==void 0&&u!==void 0&&m!==u&&N(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let d=t.extensions?.KHR_materials_anisotropy;if(d){let h={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0},m=d.anisotropyTexture?.index;m!==void 0&&(h.texture=e.textures[m]),r.anisotropy=h}return new Ft(r)}function Za(t,e){return t.extensions?.KHR_materials_unlit?Qa(t,e):Ja(t,e)}function Dn(t,e){let r=t.materials??[];r.forEach((s,i)=>{let o=Za(s,e);o.label=s.name,e.materials[i]=o,s.name&&(e.material[s.name]=o)}),t.meshes?.some(s=>s.primitives.some(i=>i.material===void 0))&&(e.materials[r.length]=new Ft({metallic:1,roughness:1}))}var ec={directional:0,point:1,spot:2};function Sn(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let s=r.spot?.outerConeAngle??Math.PI/4,i=r.spot?.innerConeAngle??0;return{name:r.name,color:Ae(r.color??[1,1,1]),intensity:r.intensity,type:ec[r.type],range:r.range??0,coneAngle:s*ft,penumbra:s>0?Math.max(0,Math.min(1,1-i/s)):0}}))}var Jt=5126,tc={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function rc(t,e,r){let s={},i=r.extensions?.KHR_draco_mesh_compression;if(i)Object.assign(s,await pn(t,e,r,i));else{if(r.indices!==void 0){let a=ye(t,e,r.indices);s.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=Wt[a];if(c){let l=r.attributes[a],d=ye(t,e,l),h=t.accessors?.[l];if((c==="colors"||c==="colors1")&&h){s[c]=jt(d,h.type==="VEC3"?3:4);continue}s[c]=d}else ue(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=sc(t,e,r.targets);a&&(s.morphTargets=a)}}let o=r.attributes.TEXCOORD_0;o!==void 0&&t.accessors&&(s.uvs=In(s.uvs,t.accessors[o]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];s.positions=In(s.positions,a);let{min:c,max:l}=a;if(c&&l){let d=a.normalized?Xt[a.componentType]:1;s.bounds3D=new Y(new F(c[0]*d,c[1]*d,c[2]*d),new F(l[0]*d,l[1]*d,l[2]*d))}else if(a.componentType!==Jt)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return s.topology=tc[r.mode??4],new q(s)}function In(t,e){return e.componentType===Jt||!ArrayBuffer.isView(t)?t:{buffer:new it({data:e.type==="VEC3"?_s(t):t,usage:oe.VERTEX|oe.COPY_DST}),format:gn(e)}}function sc(t,e,r){let s=[],i=0;for(let o=0;o<r.length;o++){let n=r[o].POSITION;if(n===void 0){N(`[@pixi/3d] morph target ${o} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==Jt){N(`[@pixi/3d] morph target ${o} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:ye(t,e,n,!0)},l=r[o].NORMAL;if(l!==void 0){let d=t.accessors?.[l];d&&d.componentType!==Jt?N(`[@pixi/3d] morph target ${o} has non-float NORMAL deltas; morphing positions only.`):(c.normals=ye(t,e,l,!0),i++)}s.push(c)}if(i>0&&i<s.length){N("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let o of s)o.normals=void 0}return s.length>0?s:void 0}async function Bn(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(s,i)=>{let o=await Promise.all(s.primitives.map(a=>rc(t,e,a))),n=o[0]?.morphTargetCount??0;for(let a=1;a<o.length;a++)o[a].morphTargetCount!==n&&N(`[@pixi/3d] mesh ${i} primitive ${a} has ${o[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[i]=o,s.name&&o.length>0&&(r.geometry[s.name]=o[0])}))}function Pn(t,e){t.nodes&&(e.nodes=t.nodes.map((r,s)=>{let i=r.children??[],o={label:r.name||`node_${s}`,children:i};if(r.matrix&&r.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),ic(r.matrix,o.position,o.rotation,o.scale)):(r.translation&&(o.position=new Float32Array(r.translation)),r.scale&&(o.scale=new Float32Array(r.scale)),r.rotation&&(o.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(o.camera=r.camera),r.mesh!==void 0){o.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;o.materials=n.primitives.map(l=>l.material??a);let c=r.weights??n.weights;c&&(o.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(o.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(o.visible=!1)),r.skin!==void 0&&(o.skin=r.skin),o}))}function ic(t,e,r,s){let i=t,o=Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]),n=Math.sqrt(i[4]*i[4]+i[5]*i[5]+i[6]*i[6]),a=Math.sqrt(i[8]*i[8]+i[9]*i[9]+i[10]*i[10]);i[0]*(i[5]*i[10]-i[9]*i[6])-i[4]*(i[1]*i[10]-i[9]*i[2])+i[8]*(i[1]*i[6]-i[5]*i[2])<0&&(o=-o),e[0]=i[12],e[1]=i[13],e[2]=i[14];let c=1/o,l=1/n,d=1/a,h=i[0]*c,m=i[1]*c,u=i[2]*c,p=i[4]*l,f=i[5]*l,v=i[6]*l,g=i[8]*d,y=i[9]*d,x=i[10]*d,b=h+f+x;if(b>0){let T=.5/Math.sqrt(b+1);r[3]=.25/T,r[0]=(v-y)*T,r[1]=(g-u)*T,r[2]=(m-p)*T}else if(h>f&&h>x){let T=2*Math.sqrt(1+h-f-x);r[3]=(v-y)/T,r[0]=.25*T,r[1]=(p+m)/T,r[2]=(g+u)/T}else if(f>x){let T=2*Math.sqrt(1+f-h-x);r[3]=(g-u)/T,r[0]=(p+m)/T,r[1]=.25*T,r[2]=(y+v)/T}else{let T=2*Math.sqrt(1+x-h-f);r[3]=(m-p)/T,r[0]=(g+u)/T,r[1]=(y+v)/T,r[2]=.25*T}s[0]=o,s[1]=n,s[2]=a}function kn(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var Fe=new U,oc=new U,nc=new U,ut=new F,mt=new Se,Wr=new F,ac=new F(1,1,1),cc=1e-6;function Mn(t,e,r){if(!t.skins){r.skins=[];return}let s=hc(t.nodes),i=new Map,o=[],n=[],a=t.skins.map(d=>({skinRaw:d,parentNode:dc(d.joints,s),nodes:[]})),c=d=>{if(d.nodes=mc(d.skinRaw.joints,d.parentNode,s),!!r.nodes)for(let h of d.nodes){if(An(t.nodes,h,i))continue;let m=r.nodes[h];m&&(m.isJoint=!0)}};a.forEach(c);let l=!0;for(;l;){l=!1;for(let d of a){let h=uc(d.parentNode,s,t.nodes,r.nodes);h!==d.parentNode&&(d.parentNode=h,c(d),l=!0)}}for(let{skinRaw:d,parentNode:h,nodes:m}of a){let u=ye(t,e,d.inverseBindMatrices),p=d.joints,f=new Map;m.forEach((w,B)=>f.set(w,B));let v=m.length,g=new Int16Array(v),y=new Int32Array(v);for(let w=0;w<v;w++){let B=m[w],S=s[B];y[w]=B;let _=f.get(S);g[w]=_!==void 0?_:-1}let x=new Int16Array(p.length);for(let w=0;w<p.length;w++)x[w]=f.get(p[w]);let b=m.map(w=>t.nodes?.[w]?.name||`node_${w}`),T=o.findIndex(w=>Rn(w.skeletonNodes,y)&&Rn(w.inverseBindMatrices,u));if(T!==-1){n.push(T);continue}n.push(o.length),o.push({name:d.name,inverseBindMatrices:u,skeletonParent:g,skeletonNodes:y,skeletonJoints:x,skeletonLabels:b,parentNode:h,bindShapeMatrix:lc(p[0],h,s,r.nodes,u)})}if(r.skins=o,r.nodes)for(let d of r.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function lc(t,e,r,s,i){if(t===void 0||!s)return;Fe.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let l=s[c];l&&(l.position?ut.fromArray(l.position):ut.set(0,0,0),l.rotation?mt.fromArray(l.rotation):mt.set(0,0,0,1),Fe.premultiply(oc.compose(ut,mt,l.scale?Wr.fromArray(l.scale):ac)))}Fe.multiply(nc.fromArray(i));let o=Fe.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(o[c]-(c%5===0?1:0))<cc;if(n)return;let a=Fe.determinant();if(!(a===0||!Number.isFinite(a)))return Fe.decompose(ut,mt,Wr),Fe.compose(ut,mt,Wr),new Float32Array(Fe.elements)}function Rn(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function hc(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,s)=>{r.children?.forEach(i=>{e[i]=s})}),e}function An(t,e,r){let s=r.get(e);if(s!==void 0)return s;r.set(e,!1);let i=t?.[e],o=i?.mesh!==void 0;if(!o&&i?.children){for(let n of i.children)if(An(t,n,r)){o=!0;break}}return r.set(e,o),o}function dc(t,e){let r=new Set(t),s;for(let i of t){let o=e[i];if(r.has(o))continue;let n=[];for(let a=o;a!==-1;a=e[a])n.push(a);if(s=s?s.filter(a=>n.includes(a)):n,!s.length)return-1}return s?.[0]??-1}function uc(t,e,r,s){let i=t;for(let o=t;o!==-1;o=e[o]){let n=r?.[o];(n?.mesh!==void 0&&n.skin!==void 0||s?.[o]?.isJoint)&&(i=e[o])}return i}function mc(t,e,r){let s=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!s.has(a);)s.add(a),a=r[a]}let i=new Map,o=n=>{if(i.has(n))return i.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return i.set(n,a),a};return Array.from(s).sort((n,a)=>o(n)-o(a))}var fc={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Ln(t,e,r){t.textures&&t.textures.forEach((s,i)=>{let o=e[s.source],n={...fc,...t.samplers?.[s.sampler]},a=o.source.style;a.addressModeU=Fn(n.wrapS),a.addressModeV=Fn(n.wrapT),a.magFilter=pc(n.magFilter),a.minFilter=_c(n.minFilter),o.source.autoGenerateMipmaps=!(o.source instanceof St)&&gc(n.minFilter),r.textures[i]=o,s.name&&(r.texture[s.name]=o)})}function Fn(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function pc(t){return t===9728?"nearest":"linear"}function _c(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function gc(t){return t!==9728&&t!==9729}async function Zt(t,e=[],r=[]){let s={};Pn(t,s),kn(t,s),Sn(t,s),bn(t,s);let i=new Ht(s);return vn(t,e,i),Mn(t,e,s),Ln(t,r,i),await Bn(t,e,i),Dn(t,i),i}function En(t){let e=new DataView(t),r=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(s<2)throw new Error(`Unsupported GLB version: ${s}`);let o,n=[],a=12;for(;a<i;){let c=e.getUint32(a,!0),l=e.getUint32(a+4,!0);if(a+=8,l===1313821514){let d=new TextDecoder().decode(new Uint8Array(t,a,c));o=JSON.parse(d)}else if(l===5130562){let d=t.slice(a,a+c);n.push(d)}a+=c}if(!o)throw new Error("GLB file contains no JSON chunk");return{json:o,buffers:n}}var Vn;xt.register({clear:()=>{Vn=void 0}});async function er(t,e,r,s){let i=t.images??[],o=[],n=[],a=Array.from(await yc(t,s),async([l,d])=>{let h=i[l];if(h.uri){let m=h.uri.startsWith("data:")?h.uri:e+h.uri;o.push(m),n[l]=await s.load({src:m,parser:d})}else if(h.bufferView!==void 0){let m=await vc(h.bufferView,h.mimeType,t,await r);o.push(m);try{n[l]=await s.load({src:m,parser:d})}finally{URL.revokeObjectURL(m)}}}),c=(await Promise.allSettled([...a,r])).find(l=>l.status==="rejected");if(c)throw await s.unload(o),c.reason;return{textures:n,urls:o}}var xc=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function yc(t,e){let r=new Map,s=t.textures??[],i={KHR_texture_basisu:e.parsers.some(o=>o.id==="ktx2"),EXT_texture_avif:s.some(o=>o.extensions?.EXT_texture_avif)&&await(Vn??=ns.test()),EXT_texture_webp:!0};return s.forEach((o,n)=>{let a=o.extensions??{},c=xc.find(({name:l})=>i[l]&&a[l]);if(c)o.source=a[c.name].source,r.set(o.source,c.parser);else if(o.source!==void 0)r.set(o.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function vc(t,e,r,s){let i=r.bufferViews[t],o=s[i.buffer],n=new Blob([new Uint8Array(o,i.byteOffset||0,i.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var On={extension:{type:re.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return Dt(t,"model/gltf-binary")||De(t,".glb")},async load(t,e,r){let s=await(await fetch(t)).arrayBuffer(),i=t.substring(0,t.lastIndexOf("/")+1),{json:o,buffers:n}=En(s);bc(o.buffers??[],n),await Yt(o,n);let a=await er(o,i,n,r),c=await Zt(o,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};function bc(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||N(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var Nn={extension:{type:re.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return Dt(t,"model/gltf+json")||De(t,".gltf")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=(s.buffers||[]).map(async l=>{if(l.uri){if(l.uri.startsWith("data:"))return await(await fetch(l.uri)).arrayBuffer();let d=i+l.uri;return await(await fetch(d)).arrayBuffer()}if(l.extensions?.EXT_meshopt_compression?.fallback===!0||l.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(o).then(async l=>(await Yt(s,l),l)),a=await er(s,i,n,r),c=await Zt(s,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};var Hn=new Float32Array(1),wc=new Uint32Array(Hn.buffer);function jr(t,e){if(!(t>0))return 0;Hn[0]=Math.min(t,ks);let r=wc[0],s=(r>>>23&255)-112;if(s<=0)return 0;let i=23-e;return(s<<e|r>>>i&(1<<e)-1)+(r>>>i-1&1)}function Tc(t,e,r,s){switch(t){case 0:s[0]=1,s[1]=-r,s[2]=-e;break;case 1:s[0]=-1,s[1]=-r,s[2]=e;break;case 2:s[0]=e,s[1]=1,s[2]=r;break;case 3:s[0]=e,s[1]=-1,s[2]=-r;break;case 4:s[0]=e,s[1]=-r,s[2]=1;break;default:s[0]=-e,s[1]=-r,s[2]=-1}}function Cc(t,e){let r=e>>1;for(let s=0;s<r;s++)for(let i=0;i<r;i++){let o=(s*2*e+i*2)*3,n=o+e*3,a=(s*r+i)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[o+c]+t[o+3+c]+t[n+c]+t[n+3+c])}}function Un(t,e){let r=new Uint32Array(e);for(let s=0;s<e;s++)r[s]=(jr(t[s*3],6)|jr(t[s*3+1],6)<<11|jr(t[s*3+2],5)<<22)>>>0;return r}function Gn(t,e,r){let{width:s,height:i,data:o}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let f=0;f<6;f++){for(let g=0;g<e;g++){let y=(g+.5)/e*2-1;for(let x=0;x<e;x++){let b=(x+.5)/e*2-1;Tc(f,b,y,n);let T=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),w=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*s-.5,B=(.5-Math.asin(n[1]/T)/Math.PI)*i-.5,S=Math.floor(w),_=Math.max(0,Math.floor(B)),C=w-S,D=Math.min(1,Math.max(0,B-_)),k=(S%s+s)%s,I=(k+1)%s,O=Math.min(_,i-1)*s,P=Math.min(_+1,i-1)*s,R=(g*e+x)*3;for(let M=0;M<3;M++){let L=o[(O+k)*3+M]*(1-C)+o[(O+I)*3+M]*C,H=o[(P+k)*3+M]*(1-C)+o[(P+I)*3+M]*C;a[R+M]=L*(1-D)+H*D}}}let v=[Un(a,e*e)];for(let g=e;g>1;g>>=1)Cc(a,g),v.push(Un(a,(g>>1)**2));c.push(new St({resource:v,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[l,d,h,m,u,p]=c;return de.from({faces:{right:l,left:d,top:h,bottom:m,front:u,back:p},label:r,mipLevelCount:l.mipLevelCount})}var Dc=new TextDecoder("latin1");function zn(t){let e=new Uint8Array(t),r=0,s=()=>{let h=r;for(;r<e.length&&e[r]!==10;)r++;let m=Dc.decode(e.subarray(h,r));return r++,m};for(let h=s();h!=="";h=s())if(h.startsWith("FORMAT=")&&h!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${h.slice(7)}"; only 32-bit_rle_rgbe is read.`);let i=/^-Y (\d+) \+X (\d+)$/.exec(s().trim());if(!i)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let o=Number(i[1]),n=Number(i[2]),a=new Float32Array(n*o*3),c=new Uint8Array(n*4),l=n>=8&&n<32768,d=new Float64Array(256);for(let h=1;h<256;h++)d[h]=2**(h-136);for(let h=0;h<o;h++){if(l&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let u=0;u<4;u++){let p=0;for(;p<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let f=e[r++];if(f>128){f-=128;let v=e[r++];for(let g=0;g<f;g++)c[p++*4+u]=v}else for(let v=0;v<f;v++)c[p++*4+u]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let m=h*n*3;for(let u=0;u<n;u++){let p=d[c[u*4+3]];a[m]=(c[u*4]+.5)*p,a[m+1]=(c[u*4+1]+.5)*p,a[m+2]=(c[u*4+2]+.5)*p,m+=3}}return{width:n,height:o,data:a}}function Sc(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var qn={extension:{type:re.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return De(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let s=zn(await r.arrayBuffer()),i=e?.data?.faceSize??Sc(s.width);return Gn(s,i,wt.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var Kn={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function Wn(){ot.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),ot.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),ot.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),ot.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}Ee.add(Nn,On,dn,qn);Ee.mixin(V,Qi);Ee.mixin(Hr,Kn);var Ic=[{extension:{type:re.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-IJBNWCZK.js")},{extension:{type:re.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-DV3IA3GI.js")}];Wn();Ee.add(...Ic);var Bc=`{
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
}`,Pc=`{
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
}`,Rx={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:Bc}},gpu:{fragment:{lobePostLighting:Pc}}},Mx={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>"}},gl:{fragment:{material:`{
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
  }`}}};var Qn=[],rr=[],tr={};function Fx(t){Qn=t.bones,rr=t.summon_overlays?t.planes.flatMap(e=>[e,{id:`${e.id}_u`,over:e.id,eps:.002,fade:"out",bones:e.bones,rough:e.rough}]):t.planes,tr=Object.fromEntries(rr.map(e=>[e.id,e]))}function sr(t,e,r,s,i){if(t.over)return sr(tr[t.over],e,r,s,i)+t.eps;if(t.parent){let m=Math.min(1,Math.hypot(e-t.pivot[0],r-t.pivot[1])/t.reach),u=m*m*(3-2*m);return sr(tr[t.parent],e,r,s,i)+t.eps+t.lift*u}let o=Rc(t,e,r)+t.relief*(s-(i.mean[t.id]??.5));if(!t.join)return o;let n=t.join,a=Math.min(1,Math.hypot(e-n.at[0],r-n.at[1])/n.reach),c=a*a*(3-2*a),l=n.to||"torso",d=tr[l],h=d.z+n.off+d.relief*(s-(i.mean[l]??.5));return h+(o-h)*c}var kc=2,jn=7.3,ir=t=>(jn-t)/jn;function Rc(t,e,r){if(!t.root)return t.z;let s=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,i=Math.min(1,s),o=i*i*(3-2*i);return t.rootZ+(t.z-t.rootZ)*o}var Le=13,$n=95,Yn=-.05;function Lx(t){let[e,r]=t.card,[s,i,o,n]=t.art_rect,a=kc/e,c=r*a,[l,d]=t.offset||[0,0];return{s:a,H:c,aw:o,ah:n,ox:l,oy:d,full:!!t.space,x:h=>(s+h-e/2)*a,y:h=>(r/2-i-h)*a,artRect:[(s-e/2)*a,(r/2-i)*a,o*a,n*a]}}function Mc(t,e,r,s){let i=Math.cos(t),o=Math.sin(t),n=Math.cos(e),a=Math.sin(e),c=Math.cos(r),l=Math.sin(r);return s[0]=c*n,s[1]=c*a*o-l*i,s[2]=c*a*i+l*o,s[3]=l*n,s[4]=l*a*o+c*i,s[5]=l*a*i-c*o,s[6]=-a,s[7]=n*o,s[8]=n*i,s}function Ac(t,e,r){let s=t.r,i=e.r,o=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=s[n*3]*i[a]+s[n*3+1]*i[3+a]+s[n*3+2]*i[6+a];for(let n=0;n<3;n++)r.t[n]=s[n*3]*e.t[0]+s[n*3+1]*e.t[1]+s[n*3+2]*e.t[2]+t.t[n];return r}var $r=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),Xn=class{constructor(e,r={mean:{}},s=()=>!0){this.bones=Qn.map(([i,o,n,a])=>{let c=rr.find(p=>s(p.id)&&p.bones.includes(i))||rr.find(p=>p.bones.includes(i)),[l,d]=n,[h,m]=a,u=c?sr(c,l,d,r.mean[c.id]??r.mean.torso??.5,r):.05;return{id:i,parent:o,headPx:[l,d],tailPx:[h,m],pivot:[e.x(l)*ir(u),e.y(d)*ir(u),u],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:$r(),local:$r()}}),this.byId=Object.fromEntries(this.bones.map(i=>[i.id,i]));for(let i of this.bones)i.p=i.parent?this.byId[i.parent]:null}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=$r();for(let r of this.bones){let s=r.local,[i,o,n]=r.pivot;if(Mc(r.rx,r.ry,r.rz,s.r),r.sc!==1)for(let a=0;a<9;a++)s.r[a]*=r.sc;s.t[0]=i+r.tx-(s.r[0]*i+s.r[1]*o+s.r[2]*n),s.t[1]=o+r.ty-(s.r[3]*i+s.r[4]*o+s.r[5]*n),s.t[2]=n+r.tz-(s.r[6]*i+s.r[7]*o+s.r[8]*n),r.p?(Ac(r.p.world,s,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(s.r),r.world.t.set(s.t))}}};function Fc(t,e,r,s){let i=s[0]-r[0],o=s[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*i+(e-r[1])*o)/(i*i+o*o||1)));return Math.hypot(t-r[0]-n*i,e-r[1]-n*o)}function Ex(t,e,r,s,i,o,n){let[a,c,l,d]=e,h=l-a,m=d-c,u=Math.ceil(h/Le),p=Math.ceil(m/Le),f=new Uint8Array(u*p);for(let P=0;P<p;P++)for(let R=0;R<u;R++){let M=0;for(let L=P*Le;L<Math.min(m,(P+1)*Le)&&!M;L+=2)for(let H=R*Le;H<Math.min(h,(R+1)*Le);H+=2)if(r[L*h+H]>40){M=1;break}f[P*u+R]=M}let v=new Uint8Array(u*p);for(let P=0;P<p;P++)for(let R=0;R<u;R++){let M=0;for(let L=-1;L<=1;L++)for(let H=-1;H<=1;H++){let X=R+H,Q=P+L;X>=0&&Q>=0&&X<u&&Q<p&&f[Q*u+X]&&(M=1)}v[P*u+R]=M}let g=new Int32Array((u+1)*(p+1)).fill(-1),y=0;for(let P=0;P<p;P++)for(let R=0;R<u;R++)if(v[P*u+R])for(let[M,L]of[[R,P],[R+1,P],[R,P+1],[R+1,P+1]])g[L*(u+1)+M]<0&&(g[L*(u+1)+M]=y++);let x=new Float32Array(y*3),b=new Float32Array(y*3),T=new Float32Array(y*2),w=new Float32Array(y),B=n.field,S=B?B.bones.map(P=>o.byId[P]):t.bones.map(P=>o.byId[P]),_=Math.min(B?4:3,S.length),C=new Uint8Array(y*_),D=new Float32Array(y*_),k=(P,R)=>s[Math.min(m-1,Math.max(0,Math.round(R)))*h+Math.min(h-1,Math.max(0,Math.round(P)))]/255,I=(P,R)=>sr(t,a+P-i.ox,c+R-i.oy,k(P,R),n);for(let P=0;P<=p;P++)for(let R=0;R<=u;R++){let M=g[P*(u+1)+R];if(M<0)continue;let L=Math.min(h,R*Le),H=Math.min(m,P*Le),X=a+L-i.ox,Q=c+H-i.oy,or=i.full?$n:Math.min(X,Q,i.aw-X,i.ah-Q),le=Math.max(0,Math.min(1,or/$n)),ve=le*le*(3-2*le),J=I(L,H);J=Math.min(J,Yn+(J-Yn)*ve),x[M*3]=i.x(X)*ir(J),x[M*3+1]=i.y(Q)*ir(J),x[M*3+2]=J,w[M]=1-ve,T[M*2]=L/h,T[M*2+1]=H/m;let Z=6,be=(I(L+Z,H)-I(L-Z,H))/(2*Z*i.s),we=-(I(L,H+Z)-I(L,H-Z))/(2*Z*i.s),Ge=1/Math.hypot(be,we,1);if(b[M*3]=-be*Ge,b[M*3+1]=-we*Ge,b[M*3+2]=Ge,B){let E=B.sample(X,Q);for(let K=0;K<_;K++)C[M*_+K]=E[K][0],D[M*_+K]=E[K][1];continue}let ie=S.map((E,K)=>[K,Math.pow(1/(Fc(X,Q,E.headPx,E.tailPx)+35),4)]);if(t.join){let E=t.join,K=Math.min(1,Math.hypot(X-E.at[0],Q-E.at[1])/E.reach),ze=K*K*(3-2*K),st=ie.reduce((Te,qe)=>Te+qe[1],0);for(let Te of ie)Te[1]=Te[1]/st*ze;ie[0][1]+=1-ze}ie.sort((E,K)=>K[1]-E[1]);let rt=0;for(let E=0;E<_;E++)rt+=ie[E][1];for(let E=0;E<_;E++)C[M*_+E]=ie[E][0],D[M*_+E]=ie[E][1]/rt}let O=[];for(let P=0;P<p;P++)for(let R=0;R<u;R++)if(v[P*u+R]){let M=g[P*(u+1)+R],L=g[P*(u+1)+R+1],H=g[(P+1)*(u+1)+R],X=g[(P+1)*(u+1)+R+1];O.push(M,H,L,L,H,X)}return{rest:x,nrm:b,uvs:T,pin:w,wIdx:C,wVal:D,K:_,bones:S,indices:new Uint32Array(O),count:y}}function Vx(t,e,r){let{rest:s,nrm:i,pin:o,wIdx:n,wVal:a,K:c,bones:l,count:d}=t;for(let h=0;h<d;h++){let m=s[h*3],u=s[h*3+1],p=s[h*3+2],f=i[h*3],v=i[h*3+1],g=i[h*3+2],y=0,x=0,b=0,T=0,w=0,B=0;for(let C=0;C<c;C++){let D=a[h*c+C];if(D<.001)continue;let k=l[n[h*c+C]].world,I=k.r,O=k.t;y+=D*(I[0]*m+I[1]*u+I[2]*p+O[0]),x+=D*(I[3]*m+I[4]*u+I[5]*p+O[1]),b+=D*(I[6]*m+I[7]*u+I[8]*p+O[2]),T+=D*(I[0]*f+I[1]*v+I[2]*g),w+=D*(I[3]*f+I[4]*v+I[5]*g),B+=D*(I[6]*f+I[7]*v+I[8]*g)}let S=o[h];if(S>0){let C=Math.min(1,S*2.5);y+=(m-y)*S,x+=(u-x)*S,b+=(p-b)*C,T+=(f-T)*S,w+=(v-w)*S,B+=(g-B)*S}let _=1/(Math.hypot(T,w,B)||1);e[h*3]=y,e[h*3+1]=x,e[h*3+2]=b,r[h*3]=T*_,r[h*3+1]=w*_,r[h*3+2]=B*_}}function Lc(t,e,r){let s=!1;for(let i=0,o=r.length-1;i<r.length;o=i++){let[n,a]=r[i],[c,l]=r[o];a>e!=l>e&&t<(c-n)*(e-a)/(l-a)+n&&(s=!s)}return s}function Ec(t,e,r,s){let i=Float32Array.from(t),o=new Float32Array(e*r);if(s<1)return i;for(let n=0;n<3;n++){for(let a=0;a<r;a++){let c=a*e,l=0;for(let d=-s;d<=s;d++)l+=i[c+Math.min(e-1,Math.max(0,d))];for(let d=0;d<e;d++)o[c+d]=l/(2*s+1),l+=i[c+Math.min(e-1,d+s+1)]-i[c+Math.max(0,d-s)]}for(let a=0;a<e;a++){let c=0;for(let l=-s;l<=s;l++)c+=o[Math.min(r-1,Math.max(0,l))*e+a];for(let l=0;l<r;l++)i[l*e+a]=c/(2*s+1),c+=o[Math.min(r-1,l+s+1)*e+a]-o[Math.max(0,l-s)*e+a]}}return i}function Ox(t,e){let r=t.cell||4,[s,i]=e.space||e.art,[o,n]=e.offset||[0,0],a=Math.ceil(s/r),c=Math.ceil(i/r),l=new Int16Array(a*c).fill(-1),d=[t.default||"body"],h=t.regions.map(f=>{d.includes(f.bone)||d.push(f.bone);let v=f.poly.map(y=>y[0]),g=f.poly.map(y=>y[1]);return{...f,k:d.indexOf(f.bone),bb:[Math.min(...v),Math.min(...g),Math.max(...v),Math.max(...g)]}});for(let f=0;f<c;f++)for(let v=0;v<a;v++){let g=(v+.5)*r-o,y=(f+.5)*r-n;for(let x of h)if(!(g<x.bb[0]||g>x.bb[2]||y<x.bb[1]||y>x.bb[3])&&Lc(g,y,x.poly)){l[f*a+v]=x.k;break}}let m=f=>f===0?t.default_blend??40:Math.max(...h.filter(v=>v.k===f).map(v=>v.blend??40)),u=d.map((f,v)=>{let g=new Float32Array(a*c);for(let y=0;y<g.length;y++)g[y]=l[y]===v||v===0&&l[y]<0?1:0;return Ec(g,a,c,Math.round(m(v)/r/1.7))}),p=(f,v,g)=>{let y=Math.min(a-1.001,Math.max(0,(v+o)/r-.5)),x=Math.min(c-1.001,Math.max(0,(g+n)/r-.5)),b=Math.floor(y),T=Math.floor(x),w=y-b,B=x-T,S=T*a+b;return(f[S]*(1-w)+f[S+1]*w)*(1-B)+(f[S+a]*(1-w)+f[S+a+1]*w)*B};return{bones:d,label:l,gw:a,gh:c,cell:r,sample(f,v){let g=u.map((x,b)=>[b,p(x,f,v)]).sort((x,b)=>b[1]-x[1]).slice(0,4);for(let x of g)x[1]<.02&&(x[1]=0);let y=g.reduce((x,b)=>x+b[1],0)||1;return g[0][1]===0?[[0,1],[0,0],[0,0],[0,0]]:g.map(([x,b])=>[x,b/y]).concat([[0,0],[0,0],[0,0]]).slice(0,4)}}}export{q as a,ne as b,Ft as c,oa as d,qt as e,Or as f,ht as g,Hr as h,Rx as i,Mx as j,rr as k,Fx as l,kc as m,jn as n,Lx as o,Xn as p,Ex as q,Vx as r,Ox as s};
