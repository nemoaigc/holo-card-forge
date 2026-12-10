// YGO 2.5D holo card renderer (WebGL1).
// Layers: background (art window, animated) → clean frame → monster (depth parallax, breathing, sway,
// spring inertia, may pop out) → rarity finish → floating text layer (shadow, spring wobble, intro effects)
// → particles / light rays → contour glow → glare.
// Coordinates: p = card UV with y pointing down; textures are uploaded without flipping.
// Rigged cards (viewer/rigs.js): the monster texture holds the body without its movable parts; each part is
// warped around its joint and drawn twice — occluded fill behind the body, visible pixels (core) in front.
// Skeleton rigs (viewer/skeleton.js, Blue-Eyes): the parts are skinned meshes drawn by a vertex-shader pass into
// FRONT / BACK / AUX render targets over the art window; this pass samples them where it samples the body.
// Pop-out cards (viewer/popout.js): the monster is not drawn here at all — it lives on an overlay canvas in
// perspective space in front of the card — and this pass only receives its planar shadow (uPopSh).
import { loadRig } from './rigs.js';
import { createSkeletonPass, bodyStructure, MARGIN as SKEL_MARGIN } from './skeleton.js';
import { POPOUT, loadPopout, createMonsterDraw, createOverlay, clearOverlay, boneUniforms } from './popout.js';
import { createBehavior } from './behavior.js';

const QS = new URLSearchParams(location.search);
import { bgUniforms } from './bganim.js';
import { sceneTexture, WINDOW3D } from './window3d.js';

export const FINISHES = [
  { id: 'common',    label: '普通',        en: 'Common' },
  { id: 'ultra',     label: '金字 UR',     en: 'Ultra Rare' },
  { id: 'secret',    label: '秘闪',        en: 'Secret Rare' },
  { id: 'ultimate',  label: '浮雕',        en: 'Ultimate Rare' },
  { id: 'gold',      label: '全金',        en: 'Premium Gold' },
  { id: 'starlight', label: '星光',        en: 'Starlight Rare' },
  { id: 'ghost',     label: '幽灵',        en: 'Ghost Rare' },
  { id: 'quarter',   label: '25 周年碎钻', en: 'Quarter Century' },
];

export const TEXT_MODES = [
  { id: 'float',    label: '浮起',     en: 'Float' },
  { id: 'grimoire', label: '魔法书',   en: 'Grimoire' },
  { id: 'rune',     label: '符文燃烧', en: 'Rune Burn' },
  { id: 'levitate', label: '悬浮咒文', en: 'Levitate' },
  { id: 'radiance', label: '光芒迸发', en: 'Radiance' },
];

const VERT = `attribute vec2 pos; varying vec2 vP;
void main(){ vP = vec2(pos.x*.5+.5, .5-pos.y*.5); gl_Position = vec4(pos,0.,1.); }`;

const FRAG = `precision highp float;
varying vec2 vP;
uniform sampler2D uUi, uBg, uMon, uStr, uFx, uText, uDep, uPartTex, uPartCore, uScene;
uniform float uHasScene;
uniform vec4 uWin, uWin2;   // window3d.js: far, near, wall, haze | steps(unused), shadow, frameShadow, -
uniform float uParts, uArtAsp, uHasCore;
uniform sampler2D uSkF, uSkB, uSkA;
uniform float uSkel, uSkAux, uSkM, uSkBias;
uniform vec2 uBodyOff;      // skeleton root bob (art UV), anchored like the breathing
uniform sampler2D uPopSh;   // pop-out monster shadow on the card plane (card UV, mipmapped)
uniform float uPopOn, uPopBias, uPopK;
uniform vec4 uPA[4], uPB[4], uPC[4], uPD[4], uPR[4], uPE[4];
uniform vec4 uArt, uPop, uTouch, uBgAnim, uBgA2, uBgA3, uBgA4;
uniform vec2 uEye, uMonEye, uTextEye, uPx;
uniform float uAspect, uDepth, uGlow, uFoil, uBgPar, uFinish, uTime, uRadius;
uniform float uIntro, uTextMode, uTextFloat, uAnim, uHasText, uHasDepth, uBgSpeed;

const vec3 LUMA = vec3(.299, .587, .114);
const vec3 GOLD = vec3(1., .76, .33);
const vec3 SILVER = vec3(.86, .89, .95);

vec3 spectrum(float t){ return .5 + .5*cos(6.28318*(t + vec3(0., .33, .67))); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
float vnoise(vec2 x){
  vec2 i = floor(x), f = fract(x); f = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
vec2 rot(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(c*v.x - s*v.y, s*v.x + c*v.y); }
float inside01(vec2 a){ return step(0.,a.x)*step(a.x,1.)*step(0.,a.y)*step(a.y,1.); }
float rectMask(vec2 p, vec4 r, float f){
  vec2 lo = smoothstep(r.xy - f, r.xy, p), hi = 1. - smoothstep(r.zw, r.zw + f, p);
  return lo.x*lo.y*hi.x*hi.y;
}
float roundedCard(vec2 p){
  vec2 q = abs((p - .5)*vec2(1., uAspect)) - (vec2(.5, .5*uAspect) - uRadius);
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRadius;
  return 1. - smoothstep(-uPx.x, uPx.x, d);
}
bool is(float id){ return abs(uFinish - id) < .5; }
bool mode(float id){ return abs(uTextMode - id) < .5; }

// ---------- background: deep plane + per-card animation (viewer/bganim.js) ----------
vec2 bgUV(vec2 a){
  float zoom = 1.05 + .15*uBgPar;
  return (a - .5)/zoom + .5 - uEye*.075*uBgPar;
}
vec3 bgTex(vec2 b){ return texture2D(uBg, clamp(b, 0., 1.)).rgb; }
float edgeFade(vec2 b, float w){ vec2 e = min(b, 1. - b); return smoothstep(0., w, min(e.x, e.y)); }
// Two-phase flow map: content streams along d (UV per cycle) without ever accumulating distortion.
vec3 flowTex(vec2 b, vec2 d, float ph){
  float f1 = fract(ph), f2 = fract(ph + .5), w1 = 1. - abs(2.*f1 - 1.);
  return bgTex(b - d*(f1 - .5))*w1 + bgTex(b - d*(f2 - .5))*(1. - w1);
}
// Window 3D: march a ray from the window plane into the scene depth field (R of uScene). Near planes sit just
// behind the opening and barely move; far planes slide the most and get occluded by nearer ones.
float sceneD(vec2 b){ return texture2D(uScene, clamp(b, 0., 1.)).r; }
vec2 bgPOM(vec2 a, out float dz){
  if (uHasScene < .5) { dz = .5; return bgUV(a); }
  float zoom = 1.05 + .25*uBgPar;
  vec2 b0 = (a - .5)/zoom + .5;
  vec2 V = -uEye*uWin.x*uBgPar;
  float ph = 0., ps = 1.;
  vec2 uv = b0;
  for (int i = 0; i < 24; i++) {
    float h = float(i)/23.;
    uv = b0 + V*h;
    float s = uWin.y + (1. - uWin.y)*(1. - sceneD(uv));       // surface depth below the window plane
    if (s <= h) {
      float t = clamp((ps - ph)/max((ps - ph) - (s - h), 1e-4), 0., 1.);
      uv = b0 + V*mix(ph, h, t);
      break;
    }
    ph = h; ps = s;
  }
  dz = sceneD(uv);
  return uv;
}
vec3 bgAnimColor(vec2 b);
vec3 bgColor(vec2 a){
  float dz;
  vec2 b = bgPOM(a, dz);
  vec3 c = (uAnim < .5 || uBgAnim.x < .5) ? bgTex(b) : bgAnimColor(b);
  if (uHasScene > .5) {                                          // aerial perspective: far planes recede
    float l = dot(c, LUMA);
    c = mix(c, mix(c, vec3(l), .35)*.78, uWin.w*(1. - dz));
  }
  return c;
}
vec3 bgAnimColor(vec2 b){
  float t = uTime*uBgSpeed;
  vec2 asp = vec2(1., uArtAsp), c = uBgAnim.yz;
  if (abs(uBgAnim.x - 1.) < .5) {                       // ring: disc spins, lettered ring rocks
    vec2 q = (b - c)*asp; float r = length(q);
    float rIn = uBgA2.x, rOut = uBgAnim.w, band = .004;
    vec3 st = bgTex(b);
    if (r > rOut + band) return st;
    float wIn = 1. - smoothstep(rIn - band, rIn + band, r);
    float wR = (1. - wIn)*(1. - smoothstep(rOut - band, rOut + band, r));
    vec2 sIn = c + rot(q, -t*uBgA2.y)/asp;
    // The rock tapers off where the window/texture cuts the ring, so no outside texel is ever needed there.
    vec2 sR = c + rot(q, -uBgA2.z*sin(6.28318*uBgA2.w*t)*edgeFade(b, .12))/asp;
    vec3 ring = mix(st, bgTex(sR), edgeFade(sR, .004));
    return st*(1. - wIn - wR) + bgTex(sIn)*wIn + ring*wR;
  }
  if (abs(uBgAnim.x - 2.) < .5) {                       // flow: nebula / smoke
    vec2 d = normalize(uBgAnim.yz + (vec2(vnoise(b*2.5 + 3.1 + t*.02), vnoise(b*2.5 + 9.7 - t*.02)) - .5)*2.*uBgA2.y);
    float k = uBgAnim.w*edgeFade(b, .06);
    if (uBgA3.z > 0.) k *= smoothstep(uBgA3.z*.9, uBgA3.z*1.12, length((b - uBgA3.xy)*asp));
    if (uBgA4.z > 0.) k *= smoothstep(uBgA4.z*.9, uBgA4.z*1.12, length((b - uBgA4.xy)*asp));
    return flowTex(b, d*k/asp, uBgA2.x*t + vnoise(b*4.)*.6);
  }
  vec2 q = (b - c)*asp; float r = length(q);
  if (abs(uBgAnim.x - 3.) < .5) {                       // radial: energy streams out of the centre
    float k = uBgA2.x*smoothstep(0., .12, r)*edgeFade(b, .06);
    vec3 col = flowTex(b, q/max(r, 1e-4)*k/asp, uBgA2.y*t + vnoise(b*5.)*.5);
    float front = fract(t*.18)*uBgAnim.w;
    float wave = exp(-pow((r - front)/.07, 2.))*(1. - front/uBgAnim.w);
    return col*(1. + uBgA2.z*wave*2.5);
  }
  vec3 col = bgTex(b);                                  // glow: rings light up the green energy only
  float green = clamp((col.g - max(col.r, col.b))*4., 0., 1.);
  float front = fract(t*uBgA2.y*.5)*uBgAnim.w;
  float wave = exp(-pow((r - front)/.06, 2.))*(1. - front/uBgAnim.w);
  return col + col*green*uBgA2.x*(wave*1.6 + .15*(.5 + .5*sin(t*1.7)));
}

// ---------- monster: anchored parallax, breathing, sway, depth ----------
float anchorW(vec2 a){
  float w = 1.;
  w *= 1. - uTouch.x*(1. - smoothstep(0., .5, a.x));
  w *= 1. - uTouch.z*smoothstep(.5, 1., a.x);
  w *= 1. - uTouch.y*(1. - smoothstep(0., .5, a.y));
  w *= 1. - uTouch.w*smoothstep(.5, 1., a.y);
  return w;
}
vec2 monUV(vec2 a){
  float w = anchorW(a);
  vec2 m = a + uMonEye*.022*uDepth*w;
  float d0 = uHasDepth > .5 ? texture2D(uDep, clamp(a, 0., 1.)).r : .6;
  if (uAnim > .5) {
    vec2 cen = vec2(.5, .55);
    float br = sin(uTime*1.6)*.007;
    m -= (a - cen)*br*w*(.35 + .65*d0);                          // near parts swell more
    float ext = smoothstep(.18, .62, length((a - cen)*vec2(1., .9)));
    vec2 sw = vec2(sin(uTime*1.3 + a.y*6.5) + .5*sin(uTime*2.1 + a.y*13.), cos(uTime*1.1 + a.x*5.5))*.0045;
    m += sw*ext*w*(1. - .5*d0);                                  // capes, wing tips, hair sway
  }
  if (uHasDepth > .5) {                                          // volumetric parallax
    vec2 base = m;
    for (int i = 0; i < 3; i++) {
      // smoothed depth (window3d.js) when available: the raw map folds over at depth steps
      float d = uHasScene > .5 ? texture2D(uScene, clamp(m, 0., 1.)).b : texture2D(uDep, clamp(m, 0., 1.)).r;
      m = base + uMonEye*.032*(d - .45)*w;
    }
  }
  return m;
}
// ---------- rigged parts ----------
vec2 partSrc(vec2 m, vec4 PA, vec4 PB, vec4 PC, vec4 PD){
  vec2 piv = PB.xy, asp = vec2(1., uArtAsp);
  vec2 q = (m - piv - PB.zw)*asp;
  float th = PC.x + PC.y*smoothstep(0., 1., length(q)/PC.z);
  q = rot(q, -th);
  q = vec2(PA.x*q.x + PA.y*q.y, PA.z*q.x + PA.w*q.y);
  vec2 src = piv + q/asp;
  float pw = PC.w, w = 1.;                                  // stay pinned where the window cuts the part
  w *= 1. - PD.x*(1. - smoothstep(0., pw, m.x));
  w *= 1. - PD.y*(1. - smoothstep(0., pw, m.y));
  w *= 1. - PD.z*(1. - smoothstep(0., pw, 1. - m.x));
  w *= 1. - PD.w*(1. - smoothstep(0., pw, 1. - m.y));
  return mix(m, src, w);
}
// Premultiplied monster colour at art UV a; sm = where to read the structure lines (follows the moving parts).
vec2 skUV(vec2 m){ return (m + uSkM)/(1. + 2.*uSkM); }
vec4 monster(vec2 a, out vec2 sm){
  vec2 m = monUV(a);
  sm = m;
  if (uPopOn > .5) return vec4(0.);
  vec2 bm = m - uBodyOff*anchorW(a);
  vec4 body = texture2D(uMon, clamp(bm, 0., 1.));
  body.a *= inside01(bm);
  body.rgb *= body.a;
  if (uSkel > .5) {
    vec2 r = skUV(m);
    float ok = inside01(r);
    vec4 front = texture2D(uSkF, r)*ok, back = texture2D(uSkB, r)*ok;
    return front + (body + back*(1. - body.a))*(1. - front.a);
  }
  if (uParts < .5) return body;
  vec4 back = vec4(0.), front = vec4(0.);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uParts) break;
    vec2 s = partSrc(m, uPA[i], uPB[i], uPC[i], uPD[i]);
    vec4 e = uPE[i];
    vec2 lu = (s - e.xy)/(e.zw - e.xy);
    float ok = inside01(lu);
    vec2 t = mix(uPR[i].xy, uPR[i].zw, clamp(lu, 0., 1.));
    vec4 c = texture2D(uPartTex, t)*ok;
    c.rgb *= c.a;
    float k = uHasCore > .5 ? texture2D(uPartCore, t).r : 1.;
    front += c*k*(1. - front.a);
    back += c*(1. - k)*(1. - back.a);
    sm = mix(sm, s, step(.5, c.a*k));
  }
  return front + (body + back*(1. - body.a))*(1. - front.a);
}
// Contour lines at monster UV x; on skeleton rigs uStr holds the body only and the wings' lines come from AUX.
float strAt(vec2 x){
  float s = texture2D(uStr, clamp(x - uBodyOff, 0., 1.)).r;
  if (uSkAux > .5) { vec2 r = skUV(x); vec4 q = texture2D(uSkA, r)*inside01(r); s = s*(1. - q.g) + q.r; }
  return s;
}
float artLum(vec2 a){
  vec2 sm;
  vec4 m = monster(a, sm);
  vec3 b = bgColor(a);
  return dot(b*(1. - m.a) + m.rgb, LUMA);
}

// ---------- foil helpers ----------
vec3 metal(vec3 base, vec3 tint, float streak, float lift){
  float l = dot(base, LUMA);
  return tint*(lift + (1. - lift)*l*1.35) + vec3(1., .97, .88)*streak;
}
vec3 foilLetters(vec2 p, vec3 tint, float streak){
  float s = .5 + .5*sin((p.x*1.2 + p.y*5.)*22. + uEye.x*7. + uEye.y*4.);
  return tint*(.12 + .95*s*s) + vec3(1., .97, .9)*streak*.9;
}
vec3 letterFinish(vec3 c, vec2 q, float nm, float streak, vec3 spec){
  if (nm <= 0.) return c;
  vec3 r = c;
  if (is(1.) || is(3.)) r = foilLetters(q, GOLD, streak);
  else if (is(2.) || is(5.) || is(7.)) r = foilLetters(q, mix(SILVER, spec, .6), streak);
  else if (is(6.)) r = foilLetters(q, SILVER, streak);
  else if (is(4.)) r = GOLD*.16;
  return mix(c, r, nm*uFoil);
}

// ---------- text intro ----------
float front(){ return -.06 + uIntro*1.05; }                      // grimoire reveal line (card UV y)
float revealQ(vec2 p){ return clamp((front() - p.y)/.12, 0., 1.); }
float dust(vec2 p, float t, float dens, float speed, float size){
  vec2 g = p*vec2(60., 60.*uAspect); g.y += t*speed;
  vec2 id = floor(g), f = fract(g) - .5;
  float h = hash(id);
  if (h < 1. - dens) return 0.;
  vec2 o = vec2(hash(id + 1.7) - .5, hash(id + 3.1) - .5)*.5;
  return smoothstep(size, 0., length(f - o))*(.55 + .45*sin(t*5. + h*40.));
}

void main(){
  vec2 p = vP;
  float card = roundedCard(p);
  if (card <= 0.) { gl_FragColor = vec4(0.); return; }

  vec2 aSize = uArt.zw - uArt.xy;
  vec2 a = (p - uArt.xy)/aSize;
  float inArt = inside01(a);

  float popSh = uPopOn > .5 ? texture2D(uPopSh, p, uPopBias).a : 0.;
  vec3 bg = bgColor(a);
  vec2 m;
  vec4 mon = monster(a, m);
  mon.rgb /= max(mon.a, 1e-4);
  float allowed = uDepth > 0. ? max(inArt, rectMask(p, uPop, .012)) : inArt;
  mon.a *= allowed;
  vec4 ui = texture2D(uUi, p);
  vec3 fx = texture2D(uFx, p).rgb;
  float nameM = fx.r, boxM = fx.b*(1. - inArt);
  float frameM = (uHasText > .5 ? clamp(fx.g + fx.r, 0., 1.) : fx.g)*(1. - inArt);
  float monA = mon.a;

  // moving-wing shadows: coverage in AUX.b, blurred by sampling a coarse mip (sampled here, outside any branch)
  vec2 so1 = a - vec2(.028, .036) + uEye*uWin.x*.45*uBgPar, so2 = a - vec2(.016, .022)*uDepth;
  float wsh1 = 0., wsh2 = 0.;
  if (uSkAux > .5) {
    wsh1 = texture2D(uSkA, skUV(so1), uSkBias).b*inside01(skUV(so1));
    wsh2 = texture2D(uSkA, skUV(so2), uSkBias).b*inside01(skUV(so2));
  }
  if (uHasScene > .5) {
    vec2 e = uEye*uBgPar;
    if (inArt > 0.) {
      // the monster's soft shadow lies on the scene (mid depth: it slides with the background)
      vec2 so = so1;
      bg *= 1. - uWin2.y*max(texture2D(uScene, clamp(so, 0., 1.)).g*inside01(so), wsh1);
      // recessed window: inner walls appear on the side the scene slides away from; the lip shades the scene
      float W = uWin.z;
      float dl = a.x, dr = 1. - a.x, dt = a.y*uArtAsp, db = (1. - a.y)*uArtAsp;
      float wl = max(e.x, 0.)*W, wr = max(-e.x, 0.)*W, wt = max(e.y, 0.)*W, wb = max(-e.y, 0.)*W;
      float ao = exp(-min(min(dl, dr), min(dt, db))/.022);
      bg *= 1. - .3*ao;
      vec3 wallC = vec3(.2, .17, .14);
      float wall = 0., lit = 0., t = 0.;
      if (dl < wl) { wall = 1.; lit = .35; t = dl/wl; }
      if (dr < wr && dr/wr < (wall > 0. ? t : 2.)) { wall = 1.; lit = .85; t = dr/wr; }
      if (dt < wt && dt/wt < (wall > 0. ? t : 2.)) { wall = 1.; lit = .3; t = dt/wt; }
      if (db < wb && db/wb < (wall > 0. ? t : 2.)) { wall = 1.; lit = .95; t = db/wb; }
      bg = mix(bg, wallC*lit*(1.15 - .7*t), wall*smoothstep(0., .0025, min(min(dl, dr), min(dt, db)) + .0025));
    } else if (uDepth > 0.) {
      // a monster leaning out of the window casts its shadow on the frame
      vec2 so = so2;
      float sh = max(texture2D(uScene, clamp(so, 0., 1.)).g*inside01(so), wsh2);
      ui.rgb *= 1. - uWin2.z*sh*clamp(uDepth/1.5, 0., 1.)*(1. - mon.a);
    }
  }
  vec3 col = mix(ui.rgb, bg, inArt*(1. - ui.a));
  col = mix(col, mon.rgb, mon.a);
  float art = max(inArt, monA);

  float phase = dot(p, vec2(.9, .55))*1.6 + uEye.x*1.8 + uEye.y*1.1;
  float band = pow(max(0., 1. - abs(fract(phase) - .5)*2.), 3.);
  float wide = pow(max(0., 1. - abs(fract(phase) - .5)*2.), 1.6);
  vec3 spec = spectrum(phase*1.7);
  float sweepPos = dot(p - .5, normalize(vec2(1., .55))) + (uEye.x*.55 + uEye.y*.35);
  float streak = pow(max(0., 1. - abs(sweepPos)*3.2), 5.);
  float F = uFoil;
  float lum = dot(col, LUMA);
  vec2 cellUV = p*vec2(150., 150.*uAspect);
  vec2 cell = floor(cellUV);

  // ---------- rarity finishes (art + frame; lettering is handled with the text layer) ----------
  if (is(1.)) {
    vec3 holo = spectrum(phase*1.7 + lum*.6);
    col = mix(col, col*(.55 + holo*.9) + holo*.12, wide*.75*F*art);
  } else if (is(2.)) {
    float l1 = .5 + .5*sin(dot(p, normalize(vec2(1., -1.)))*260.);
    float l2 = .5 + .5*sin(dot(p, normalize(vec2(1., 1.)))*260.);
    float pat = pow(max(l1, l2), 3.);
    vec3 rb = spectrum(phase*2.3 + p.y*1.5);
    col = mix(col, col*(.5 + rb*.8) + rb*.18, pat*(.3 + .7*wide)*.85*F*art);
    col += spec*band*.12*F*frameM;
  } else if (is(3.)) {
    vec2 d = uPx/aSize*3.;
    float hx = artLum(a + vec2(d.x, 0.)) - artLum(a - vec2(d.x, 0.));
    float hy = artLum(a + vec2(0., d.y)) - artLum(a - vec2(0., d.y));
    vec2 L = normalize(vec2(-uEye.x, -uEye.y) + vec2(.35, -.55));
    float relief = clamp((hx*L.x + hy*L.y)*7., -1., 1.);
    // Strong relief on faces reads as a grimace: keep the monster's emboss gentle, the scenery bold.
    float rk = mix(.9, .35, monA), hk = mix(.45, .12, monA);
    vec3 muted = mix(col, vec3(lum)*vec3(1.05, .97, .84), mix(.5, .2, monA));
    col = mix(col, muted*(1. + relief*rk) + vec3(max(relief, 0.))*hk*(.4 + .6*band), art*F);
    float fx1 = dot(texture2D(uUi, p + vec2(uPx.x*2.5, 0.)).rgb - texture2D(uUi, p - vec2(uPx.x*2.5, 0.)).rgb, LUMA);
    float fy1 = dot(texture2D(uUi, p + vec2(0., uPx.y*2.5)).rgb - texture2D(uUi, p - vec2(0., uPx.y*2.5)).rgb, LUMA);
    col *= 1. + clamp((fx1*L.x + fy1*L.y)*6., -.6, .6)*frameM*F;
  } else if (is(4.)) {
    float grain = .85 + .15*hash(vec2(floor(p.y*900.), floor(p.x*12.)));
    float sheen = .55 + .6*pow(max(0., 1. - abs(sweepPos*1.4)), 2.);
    vec3 goldFrame = GOLD*(.18 + 1.05*pow(lum, 1.15))*grain*sheen + vec3(1., .95, .8)*streak*.5;
    col = mix(col, goldFrame, frameM*.92*F);
    float dustG = step(.975, hash(cell))*pow(max(0., sin(hash(cell + 3.)*6.28 + uEye.x*4. + uEye.y*3.)), 6.);
    col += GOLD*dustG*1.2*F*art + GOLD*band*.1*F*art;
  } else if (is(5.)) {
    float t = dot(p, normalize(vec2(1., -.38)));
    float lines = pow(.5 + .5*sin(t*520.), 10.);
    vec3 rb = spectrum(t*3. + uEye.x*1.6 + uEye.y*1.2);
    col += rb*lines*(.35 + .65*band)*.55*F*(1. - boxM*.6);
    vec2 c = fract(cellUV) - .5;
    float star = pow(max(0., 1. - abs(c.x)*14.), 10.)*pow(max(0., 1. - abs(c.y)*2.2), 4.)
               + pow(max(0., 1. - abs(c.y)*14.), 10.)*pow(max(0., 1. - abs(c.x)*2.2), 4.);
    col += vec3(star*step(.982, hash(cell))*band*1.4*F);
  } else if (is(6.)) {
    float g = dot(col, LUMA);
    vec3 ghost = vec3(.78, .87, 1.)*(.25 + g*1.25) + spec*band*.3;
    col = mix(col, ghost, art*.92*F);
  } else if (is(7.)) {
    vec2 c = fract(cellUV) - .5;
    float seed = hash(cell);
    float facet = pow(max(0., cos(seed*6.28318 + uEye.x*5. + uEye.y*3.5)), 14.);
    col += spectrum(seed + phase*.4)*facet*smoothstep(.5, .15, length(c))*(art*1.8 + frameM*1. + boxM*.15)*F;
    col += spec*band*.14*F*art;
  } else {
    col += spec*band*.04*F*art;
  }
  if (uHasText < .5) col = letterFinish(col, p, nameM, streak, spec);   // legacy cards without a text layer

  col *= 1. - uPopK*popSh;                                         // pop-out monster shadow

  // ---------- floating text layer ----------
  if (uHasText > .5) {
    vec2 o = uTextEye*.011*uTextFloat;                               // above the card: moves against the eye
    float vis = 1., lift = 0.;
    vec3 emit = vec3(0.);
    if (mode(1.)) {                                                  // grimoire: line-by-line reveal
      float q = revealQ(p);
      vis = smoothstep(0., .25, q);
      lift = (1. - q)*step(.001, q)*.016;
    } else if (mode(3.)) {                                           // levitate: continuous wave
      float a0 = smoothstep(0., .9, uIntro);
      vis = a0; lift = (1. - a0)*.012;
      o.y += sin(p.x*16. + uTime*2.2)*.0024*(.4 + uTextFloat);
      o.x += sin(p.y*40. + uTime*1.5)*.0006;
    } else if (!mode(2.)) {                                          // float / radiance: rise in
      float a0 = smoothstep(0., mode(4.) ? .45 : .8, uIntro);
      vis = a0; lift = (1. - a0)*.01;
    }
    o.y += lift;
    vec2 tp = p + o;
    vec4 tx = texture2D(uText, tp);
    float rim = clamp(tx.a - texture2D(uText, tp + uPx*2.).a, 0., 1.);
    if (mode(2.)) {                                                  // rune burn: noise dissolve + embers
      float n = vnoise(tp*vec2(70., 70.*uAspect));
      float th = uIntro*.75;
      vis = smoothstep(n, n + .07, th);
      float edge = vis*(1. - smoothstep(n + .02, n + .14, th));
      emit += vec3(1., .42, .08)*edge*3.*tx.a;
      float flick = .5 + .5*sin(uTime*6. + hash(floor(tp*vec2(110., 160.)))*6.28);
      emit += vec3(1., .5, .15)*rim*.9*flick*vis;
    }
    float nm = texture2D(uFx, tp).r;
    // soft shadow cast on the card plane (light from top-left)
    if (uTextFloat > 0.) {
      vec2 sd = vec2(.0026, .0040)*(.5 + uTextFloat) + lift*vec2(.15, .5);
      float sh = 0.;
      sh += texture2D(uText, tp - sd + vec2(uPx.x, 0.)).a;
      sh += texture2D(uText, tp - sd - vec2(uPx.x, 0.)).a;
      sh += texture2D(uText, tp - sd + vec2(0., uPx.y)).a;
      sh += texture2D(uText, tp - sd - vec2(0., uPx.y)).a;
      col *= 1. - sh*.25*.45*uTextFloat*vis;
    }
    // dark halo behind foil lettering keeps names readable on a plate of similar brightness
    if (uFinish > .5 && !is(4.)) {
      float halo = 0.;
      halo = max(halo, texture2D(uText, tp + vec2(uPx.x*2.5, 0.)).a);
      halo = max(halo, texture2D(uText, tp - vec2(uPx.x*2.5, 0.)).a);
      halo = max(halo, texture2D(uText, tp + vec2(0., uPx.y*2.5)).a);
      halo = max(halo, texture2D(uText, tp - vec2(0., uPx.y*2.5)).a);
      col = mix(col, col*.3, halo*nm*.85*F*vis);
    }
    vec3 lc = letterFinish(tx.rgb, tp, nm, streak, spec);
    if (mode(1.)) {                                                  // burning-gold glyphs before they settle
      float q = revealQ(p);
      float hot = (1. - q)*step(.001, q);
      lc = mix(lc, GOLD*1.6 + vec3(.3), hot);
      emit += GOLD*hot*1.2*tx.a;
    }
    col = mix(col, lc, tx.a*vis);
    col += emit;

    // particles rising from the page
    float region = clamp(texture2D(uFx, p).r*2. + texture2D(uFx, p).b, 0., 1.);
    if (mode(1.)) {
      float near = exp(-abs(p.y - front())*22.)*step(uIntro, 2.2);
      col += GOLD*1.4*dust(p, uTime, .16, 3.5, .16)*region*(.1 + 2.*near);
    } else if (mode(2.)) {
      col += vec3(1., .45, .1)*1.6*dust(p, uTime, .07, 5., .12)*region;
    } else if (mode(3.)) {
      col += vec3(.75, .9, 1.)*1.3*dust(p + vec2(0., sin(uTime + p.x*9.)*.004), uTime*.6, .09, 2.5, .14)*region;
    } else if (mode(4.)) {                                           // radiance: light shafts streaming out of the text
      vec2 dir = normalize(p - vec2(.5, .55) + 1e-4);
      float rays = 0., dec = 1.;
      for (int i = 1; i <= 16; i++) {
        rays += texture2D(uText, tp - dir*float(i)*.006).a*dec;
        dec *= .88;
      }
      float inten = 2.2*exp(-uIntro*.9) + .22*(.5 + .5*sin(uTime*1.8));
      col += vec3(1., .9, .65)*rays*.24*inten*(1. - tx.a*.6);
      col += vec3(1., .9, .6)*tx.a*.5*exp(-uIntro*1.5);            // glyphs flash white-gold first
    }
  }

  // ---------- contour glow ----------
  if (uGlow > 0.) {
    float line = strAt(m)*monA;
    float halo = 0.;
    for (int i = 0; i < 8; i++) {
      float ang = float(i)*.7854;
      halo += strAt(m + vec2(cos(ang), sin(ang))*uPx*3.5/aSize);
    }
    halo = halo/8.*monA;
    vec3 gc = is(6.) ? vec3(.8, .92, 1.) : (is(4.) || is(3.)) ? GOLD : spec*.8 + .35;
    float pulse = uAnim > .5 ? .75 + .25*sin(uTime*2.) : 1.;
    col += gc*(line*1.4 + halo*.9)*uGlow*(.35 + .65*band)*pulse;
  }

  vec2 gp = (p - (.5 - uEye*.55))*vec2(1., uAspect*.75);
  col += vec3(pow(max(0., 1. - length(gp)*1.15), 4.))*.2*(.4 + .6*F);

  gl_FragColor = vec4(clamp(col, 0., 1.)*card, card);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('无法加载 ' + url));
    img.src = url;
  });
}

// Fraction of each window edge (left, top, right, bottom) that the monster touches.
function edgeTouch(img) {
  const n = 256, c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, n, n);
  const d = x.getImageData(0, 0, n, n).data;
  const a = (i, j) => d[(j*n + i)*4 + 3] > 128 ? 1 : 0;
  let l = 0, t = 0, r = 0, b = 0;
  for (let k = 0; k < n; k++) { l += a(1, k); r += a(n - 2, k); t += a(k, 1); b += a(k, n - 2); }
  const f = v => Math.min(1, (v/n)*4);
  return [f(l), f(t), f(r), f(b)];
}

export async function createHolo(canvas, base, card) {
  clearOverlay();
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) throw new Error('浏览器不支持 WebGL');
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const L = card.layers;
  const hasText = Boolean(L.text && L.ui_clean);
  const sources = [hasText ? L.ui_clean : L.ui, L.background, L.monster, L.structure, L.fx, L.text, L.depth];
  const samplers = ['uUi', 'uBg', 'uMon', 'uStr', 'uFx', 'uText', 'uDep'];
  const [imgs, rig, sceneImgs] = await Promise.all([
    Promise.all(sources.map(s => s ? loadImage(base + s) : null)),
    loadRig(card.slug, base, card).catch(err => { console.warn('rig disabled:', err); return null; }),
    Promise.all([L.bg_depth ? loadImage(base + L.bg_depth).catch(() => null) : null, loadImage(base + L.monster)]),
  ]);
  const touch = edgeTouch(imgs[2]);                 // anchoring follows the full monster silhouette
  const units = gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS);
  let pop = null;
  if (rig && POPOUT[card.slug] && QS.get('popout') !== '0' && units >= 9) {
    try {
      const model = await loadPopout(card.slug, base, card, rig);
      const seed = QS.has('seed') ? +QS.get('seed') : undefined;
      pop = { model, behavior: createBehavior(card.slug, seed), shadow: createMonsterDraw(gl, model),
        overlay: createOverlay(canvas, model), tex: gl.createTexture(), fb: gl.createFramebuffer(), t: 0 };
      gl.useProgram(prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, pop.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 512, 512, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.generateMipmap(gl.TEXTURE_2D);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pop.fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, pop.tex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      for (const t of (QS.get('poke') || '').split(',').filter(Boolean)) pop.behavior.poke(+t);
      canvas.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pop?.behavior.poke(pop.t); });
      imgs[2] = null;                                // the card no longer paints the monster
      samplers.push('uPopSh'); imgs.push({ target: pop.tex });
    } catch (err) { console.warn('pop-out disabled:', err); pop?.overlay?.remove(); pop = null; gl.useProgram(prog); }
  }
  let skel = null, skelAux = false;
  if (!pop && rig && rig.skel && units >= 9) {
    try {
      skel = createSkeletonPass(gl, rig.skel, rig, imgs[3]);
      gl.useProgram(prog);
      imgs[3] = bodyStructure(imgs[3], rig.cores);
      skelAux = units >= 10;
      const rts = skelAux ? [0, 1, 2] : [0, 1];
      rts.forEach(i => { samplers.push(['uSkF', 'uSkB', 'uSkA'][i]); imgs.push({ target: skel.targets[i] }); });
    } catch (err) { console.warn('skeleton disabled:', err); skel = null; gl.useProgram(prog); }
  }
  if (rig && !pop) imgs[2] = rig.body;
  if (rig && !skel && !pop) {
    samplers.push('uPartTex');
    imgs.push(rig.color);
    if (units >= 9) { samplers.push('uPartCore'); imgs.push(rig.core); }
  }
  // the shadow matte comes from the body alone when the wings are skinned meshes (they cast their own shadow)
  const scene = sceneTexture(sceneImgs[0], skel || pop ? rig.body : sceneImgs[1], imgs[6]);
  const hasScene = imgs.length < units;
  if (hasScene) { samplers.push('uScene'); imgs.push(scene); }
  const texObjs = imgs.map((img, i) => {
    if (img && img.target) {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, img.target);
      gl.uniform1i(gl.getUniformLocation(prog, samplers[i]), i);
      return img.target;
    }
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(prog, samplers[i]), i);
    return t;
  });

  const U = n => gl.getUniformLocation(prog, n);
  const W = card.width, H = card.height;
  const [ax, ay, aw, ah] = card.art_rect, [px, py, pw, ph] = card.pop_rect;
  gl.uniform4f(U('uArt'), ax/W, ay/H, (ax + aw)/W, (ay + ah)/H);
  gl.uniform4f(U('uPop'), px/W, py/H, (px + pw)/W, (py + ph)/H);
  gl.uniform4f(U('uTouch'), ...touch);
  gl.uniform1f(U('uAspect'), H/W);
  gl.uniform1f(U('uRadius'), .032);
  gl.uniform1f(U('uHasText'), hasText ? 1 : 0);
  gl.uniform1f(U('uHasDepth'), L.depth ? 1 : 0);
  gl.uniform1f(U('uHasCore'), rig && units >= 9 ? 1 : 0);
  gl.uniform1f(U('uParts'), 0);
  gl.uniform1f(U('uSkel'), skel ? 1 : 0);
  gl.uniform1f(U('uSkAux'), skelAux ? 1 : 0);
  gl.uniform1f(U('uSkM'), SKEL_MARGIN);
  gl.uniform2f(U('uBodyOff'), 0, 0);
  gl.uniform1f(U('uHasScene'), hasScene && sceneImgs[0] ? 1 : 0);
  gl.uniform4f(U('uWin'), WINDOW3D.far, WINDOW3D.near, WINDOW3D.wall, WINDOW3D.haze);
  gl.uniform4f(U('uWin2'), WINDOW3D.steps, pop ? 0 : WINDOW3D.shadow, pop ? 0 : WINDOW3D.frameShadow, 0);
  gl.uniform1f(U('uPopOn'), pop ? 1 : 0);
  gl.uniform1f(U('uPopK'), pop ? .5 : 0);
  gl.uniform1f(U('uArtAsp'), card.art_rect[3]/card.art_rect[2]);
  function setRig(t, anim) {
    const r = rig.uniforms(t, anim);
    gl.uniform1f(U('uParts'), r.count);
    gl.uniform1f(U('uArtAsp'), r.asp);
    for (const k of ['A', 'B', 'C', 'D', 'R', 'E']) gl.uniform4fv(U(`uP${k}`), new Float32Array(r[k]));
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth*dpr), h = Math.round(canvas.clientHeight*dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(U('uPx'), 1/w, 1/h);
  }

  return {
    touch, hasText, rig: rig ? rig.parts.map(p => p.id) : [], skeleton: Boolean(skel), popout: pop,
    render(s) {
      resize();
      if (pop) {                                    // pose → shadow pass here, monster on the overlay
        pop.t = s.time;
        const P = pop.behavior.pose(s.time, s.anim);
        const bu = boneUniforms(pop.model, P);
        pop.last = P;
        gl.bindFramebuffer(gl.FRAMEBUFFER, pop.fb);
        gl.viewport(0, 0, 512, 512);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        pop.shadow.draw(bu, { mode: 1, cssW: canvas.clientWidth, cssH: canvas.clientHeight, L: [.28, .38] });
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pop.tex); gl.generateMipmap(gl.TEXTURE_2D);
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        texObjs.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(U('uPopBias'), 1.2 + Math.max(0, bu.rootDz + pop.model.cfg.lift)/45);
        pop.overlay.render(bu, s.rot ?? [0, 0], s.eye, .1*s.foil*(s.finish > 0 ? 1 : .4));
      }
      if (skel) {                                   // mesh pass first, then restore the full-screen pass state
        const M0 = skel.draw(s.time, s.anim, [canvas.width*aw/W, canvas.height*ah/H], skelAux);
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        texObjs.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(U('uBodyOff'), ...skel.bodyOffset(M0));
        gl.uniform1f(U('uSkBias'), Math.log2(Math.max(1, canvas.width*aw/W)/48) + 2.);
      }
      gl.uniform2f(U('uEye'), s.eye[0], s.eye[1]);
      gl.uniform2f(U('uMonEye'), s.monEye[0], s.monEye[1]);
      gl.uniform2f(U('uTextEye'), s.textEye[0], s.textEye[1]);
      gl.uniform1f(U('uDepth'), s.depth);
      gl.uniform1f(U('uGlow'), s.glow);
      gl.uniform1f(U('uFoil'), s.foil);
      gl.uniform1f(U('uBgPar'), s.bgPar);
      gl.uniform1f(U('uFinish'), s.finish);
      gl.uniform1f(U('uTime'), s.time);
      gl.uniform1f(U('uIntro'), s.intro);
      gl.uniform1f(U('uTextMode'), s.textMode);
      gl.uniform1f(U('uTextFloat'), s.textFloat);
      gl.uniform1f(U('uAnim'), s.anim ? 1 : 0);
      const bga = Array.isArray(s.bgAnim) ? [s.bgAnim, [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]] : bgUniforms(s.bgAnim);
      ['uBgAnim', 'uBgA2', 'uBgA3', 'uBgA4'].forEach((n, i) => gl.uniform4f(U(n), ...bga[i]));
      gl.uniform1f(U('uBgSpeed'), s.bgSpeed);
      if (rig && !skel) setRig(s.time, s.anim);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
