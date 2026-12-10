// Pop-out monsters ("2D layers in perspective space", Blue-Eyes and Dark Magician).
//
// Scene: the card stays the CSS-3D plane it always was (app.js rotates .card3d, perspective 1400 px on .stage).
// The monster leaves that plane. It is a set of textured meshes in card-local 3D space (css px, origin at the
// card centre, y down, z toward the viewer) drawn on a transparent overlay canvas that covers the whole stage
// and reproduces the CSS camera exactly (rotateX · rotateY about the card centre, perspective about the stage
// centre). So when the card tilts, the monster's z > 0 parts really separate from the card, overlap the frame
// and can cross the card's outer edge, while the card itself (background window 3D, frame, text, finishes)
// is still drawn by holo.js on the card canvas, minus the monster.
//
// Meshes (all vertices carry rest position in art px, two bone influences, xy pins, relative depth, z anchor):
//   body   regular grid over the body layer; z = lift + relief · smoothed depth.png (volume, not a flat card)
//   wings  the skinned meshes from layers/parts/skeleton.json (Blue-Eyes)
//   parts  rigid grid meshes for rig parts without a skeleton (Dark Magician's staff)
// Bones: root (whole monster) → region bones (neck/head/tail/arm, torso/head/pads/hands, feathered polygon
// regions on the body) and the wing chains / staff. viewer/behavior.js produces the per-frame bone deltas.
//
// Window cut (our choice: "leaning out of the window"): the monster is anchored where the art window cuts it.
// Near those edges z ramps to 0 and the in-plane motion is pinned per axis, so the cut parts stay in the
// window plane exactly on the window edge and the rest of the body rises out of it — no cut line in the air.
//
// The same meshes are drawn a second time in the card's GL context, flattened onto the card plane along a
// light direction (planar shadow) into a mipmapped target: holo.js darkens the card with it, sampling a
// blurrier mip the higher the monster floats.

import { evalCurve } from './skeleton.js';

const REF_W = 440;                 // dz / lift units are css px on a 440 px wide card
const DEG = Math.PI/180;
const MAX_BONES = 16;

export const POPOUT = {
  'blue-eyes-white-dragon': {
    lift: 22, relief: 36, rampZ: .2, rampXY: .12, root: [.5, .6],
    bones: [
      { id: 'neck', pivot: [.5, .5], region: [[.37, .07], [.8, .07], [.8, .34], [.61, .36], [.6, .53], [.42, .53], [.37, .3]], feather: .035 },
      { id: 'head', parent: 'neck', pivot: [.5, .27], region: [[.36, .07], [.81, .07], [.81, .335], [.36, .335]], feather: .03 },
      { id: 'arm', pivot: [.63, .56], region: [[.64, .47], [.93, .47], [.93, .7], [.64, .7]], feather: .03 },
      { id: 'tail', pivot: [.31, .66], region: [[0, .57], [.3, .56], [.32, .71], [.17, .73], [.1, .8], [0, .86]], feather: .04 },
    ],
    wingZ: { arm: 8, finger: 18 },
  },
  'dark-magician': {
    lift: 22, relief: 30, rampZ: .2, rampXY: .1, root: [.45, .7],
    bones: [
      { id: 'torso', pivot: [.42, .97], region: [[0, 0], [1, 0], [1, .74], [0, .74]], feather: .08 },
      { id: 'head', parent: 'torso', pivot: [.46, .47], region: [[.28, 0], [.68, 0], [.68, .46], [.3, .46]], feather: .03 },
      { id: 'padL', parent: 'torso', pivot: [.34, .44], region: [[.13, .25], [.33, .29], [.35, .52], [.16, .52]], feather: .025 },
      { id: 'padR', parent: 'torso', pivot: [.59, .48], region: [[.58, .35], [.94, .33], [.93, .55], [.59, .56]], feather: .025 },
      { id: 'hands', parent: 'torso', pivot: [.38, .76], region: [[.14, .6], [.53, .62], [.53, .92], [.28, .94], [.14, .76]], feather: .03 },
    ],
    parts: { staff: { parent: 'hands', pivot: [.38, .83] } },
  },
};

// ---------- loading / mesh building ----------
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('无法加载 ' + url));
    img.src = url;
  });
}

function pixels(img, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
  x.drawImage(img, 0, 0, w, h);
  return x.getImageData(0, 0, w, h).data;
}

// Which edges (l, t, r, b) an alpha image touches.
function touches(img) {
  const n = 128, d = pixels(img, n, n), a = (i, j) => d[(j*n + i)*4 + 3] > 128 ? 1 : 0;
  let l = 0, t = 0, r = 0, b = 0;
  for (let k = 0; k < n; k++) { l += a(0, k); r += a(n - 1, k); t += a(k, 0); b += a(k, n - 1); }
  return [l, t, r, b].map(v => v > 2 ? 1 : 0);
}

const sstep = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0)/(e1 - e0))); return t*t*(3 - 2*t); };

// Distance to the cut edges in art UV → (pin x, pin y, z anchor).
function edgeTerms(u, v, cut, rampXY, rampZ, asp) {
  const d = [u, v*asp, (1 - u), (1 - v)*asp];        // isotropic (art widths)
  let px = 0, py = 0, az = 1;
  d.forEach((dist, i) => {
    if (!cut[i]) return;
    const pin = 1 - sstep(0, rampXY, dist);
    if (i % 2 === 0) px = Math.max(px, pin); else py = Math.max(py, pin);
    az *= sstep(0, rampZ, dist);
  });
  return [px, py, az];
}

function polySigned(poly, x, y) {                       // > 0 inside
  let inside = false, best = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi)*(y - yi)/(yj - yi) + xi) inside = !inside;
    const ex = xj - xi, ey = yj - yi, t = Math.max(0, Math.min(1, ((x - xi)*ex + (y - yi)*ey)/(ex*ex + ey*ey || 1)));
    best = Math.min(best, Math.hypot(x - xi - t*ex, y - yi - t*ey));
  }
  return inside ? best : -best;
}

// Smoothed depth (0..1) at grid nodes, holes outside the alpha filled from inside (push-pull), so silhouette
// vertices do not drop to the card plane and stretch the edge.
function depthField(depthImg, alphaImg, gw, gh) {
  const D = pixels(depthImg, gw, gh), A = pixels(alphaImg, gw, gh);
  let val = new Float32Array(gw*gh), wt = new Float32Array(gw*gh);
  for (let i = 0; i < gw*gh; i++) { const a = A[i*4 + 3]/255; wt[i] = a > .3 ? 1 : 0; val[i] = D[i*4]/255*wt[i]; }
  for (let pass = 0; pass < 40; pass++) {              // grow the known region outwards
    const nv = val.slice(), nw = wt.slice();
    let changed = false;
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
      const i = y*gw + x;
      if (wt[i] > 0) continue;
      let s = 0, c = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + dx, Y = y + dy;
        if (X < 0 || Y < 0 || X >= gw || Y >= gh || wt[Y*gw + X] === 0) continue;
        s += val[Y*gw + X]; c++;
      }
      if (c) { nv[i] = s/c; nw[i] = 1; changed = true; }
    }
    val = nv; wt = nw;
    if (!changed) break;
  }
  for (let pass = 0; pass < 2; pass++) {               // light smoothing
    const nv = val.slice();
    for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) {
      const i = y*gw + x;
      nv[i] = (val[i]*4 + val[i - 1] + val[i + 1] + val[i - gw] + val[i + gw])/8;
    }
    val = nv;
  }
  return { val, alpha: A };
}

function sampleField(F, gw, gh, x, y) {               // bilinear, x/y in grid units
  const X = Math.max(0, Math.min(gw - 1.001, x)), Y = Math.max(0, Math.min(gh - 1.001, y));
  const i = Math.floor(X), j = Math.floor(Y), fx = X - i, fy = Y - j;
  const v = k => F[k];
  return (v(j*gw + i)*(1 - fx) + v(j*gw + i + 1)*fx)*(1 - fy) + (v((j + 1)*gw + i)*(1 - fx) + v((j + 1)*gw + i + 1)*fx)*fy;
}

// Region-bone weights for a body vertex: leaf-most membership wins, root gets the rest; two strongest kept.
function regionWeights(bones, x, y, aw, ah) {
  const m = bones.map(b => b.region ? sstep(-b.feather*aw, b.feather*aw, polySigned(b.regionPx, x, y)) : 0);
  const w = new Array(bones.length).fill(0);
  bones.forEach((b, i) => {
    if (!b.region) return;
    const kids = bones.map((c, k) => c.parentIdx === i ? m[k] : 0);
    w[i] = Math.max(0, m[i] - Math.max(0, ...kids));
  });
  const top = bones.map((b, i) => (b.parentIdx === 0 && b.region) ? m[i] : 0);
  w[0] = Math.max(0, 1 - Math.max(0, ...top));
  const order = w.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
  const [a, b] = order;
  const s = a[0] + b[0] || 1;
  return [a[1], b[1], a[0]/s, b[0]/s];
}

const STRIDE = 10;   // pos2 bone2 w2 pin2 z2(rel, anchor)

function gridMesh(w, h, x0, y0, x1, y1, cell, keep, vertex) {
  const nx = Math.max(2, Math.ceil((x1 - x0)/cell) + 1), ny = Math.max(2, Math.ceil((y1 - y0)/cell) + 1);
  const sx = (x1 - x0)/(nx - 1), sy = (y1 - y0)/(ny - 1);
  const id = new Int32Array(nx*ny).fill(-1), verts = [], tris = [];
  const node = (i, j) => {
    const k = j*nx + i;
    if (id[k] < 0) { id[k] = verts.length/STRIDE; verts.push(...vertex(x0 + i*sx, y0 + j*sy)); }
    return id[k];
  };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    if (!keep(x0 + i*sx, y0 + j*sy, sx, sy)) continue;
    const a = node(i, j), b = node(i + 1, j), c = node(i, j + 1), d = node(i + 1, j + 1);
    tris.push(a, b, d, a, d, c);
  }
  return { verts: new Float32Array(verts), tris: new Uint16Array(tris) };
}

// Coverage test at a coarse alpha map (any alpha in the cell, dilated by one cell).
function coverage(img, aw, ah, n) {
  const gw = n, gh = Math.round(n*ah/aw), A = pixels(img, gw, gh);
  return (x, y, sx, sy) => {
    const i0 = Math.floor(x/aw*gw) - 1, i1 = Math.ceil((x + sx)/aw*gw) + 1;
    const j0 = Math.floor(y/ah*gh) - 1, j1 = Math.ceil((y + sy)/ah*gh) + 1;
    for (let j = Math.max(0, j0); j < Math.min(gh, j1); j++)
      for (let i = Math.max(0, i0); i < Math.min(gw, i1); i++) if (A[(j*gw + i)*4 + 3] > 6) return true;
    return false;
  };
}

export async function loadPopout(slug, base, card, rig) {
  const cfg = POPOUT[slug];
  if (!cfg || !rig) return null;
  const [, , aw, ah] = card.art_rect, asp = ah/aw;
  const [depthImg, partImgs] = await Promise.all([
    loadImage(base + card.layers.depth),
    Promise.all(card.parts.items.map(it => loadImage(base + it.image))),
  ]);
  const N = 96, gh = Math.round(N*asp);
  const field = depthField(depthImg, rig.body, N, gh);
  const depthAt = (x, y) => sampleField(field.val, N, gh, x/aw*N - .5, y/ah*gh - .5);

  // bones: root, skeleton chains (Blue-Eyes wings), region bones, part bones
  const bones = [{ id: 'root', kind: 'root', parentIdx: -1, pivot: [cfg.root[0]*aw, cfg.root[1]*ah] }];
  const sk = rig.skel;
  if (sk) sk.bones.forEach(b => bones.push({ ...b, kind: 'wing', parentIdx: b.parent }));
  const idx = id => bones.findIndex(b => b.id === id);
  for (const b of cfg.bones) {
    bones.push({ id: b.id, kind: 'region', parentIdx: b.parent ? idx(b.parent) : 0, pivot: [b.pivot[0]*aw, b.pivot[1]*ah],
      region: b.region, regionPx: b.region.map(([u, v]) => [u*aw, v*ah]), feather: b.feather });
  }
  for (const [id, p] of Object.entries(cfg.parts ?? {})) {
    bones.push({ id, kind: 'part', parentIdx: idx(p.parent), pivot: [p.pivot[0]*aw, p.pivot[1]*ah] });
  }
  if (bones.length > MAX_BONES) throw new Error('too many bones');

  const layers = [];
  const bodyCut = touches(rig.body);
  const cell = Math.max(aw, ah)/46;
  const body = gridMesh(aw, ah, 0, 0, aw, ah, cell, coverage(rig.body, aw, ah, 128), (x, y) => {
    const [b0, b1, w0, w1] = regionWeights(bones, x, y, aw, ah);
    const [px, py, az] = edgeTerms(x/aw, y/ah, bodyCut, cfg.rampXY, cfg.rampZ, asp);
    return [x, y, b0, b1, w0, w1, px, py, cfg.relief*(depthAt(x, y) - .45), az];
  });
  const bodyMesh = { ...body, tex: 'body', rect: [0, 0, 1, 1], box: [0, 0, aw, ah] };

  const fronts = [], backs = [];
  if (sk) {
    for (const p of sk.parts) {
      const part = rig.parts.find(q => q.id === p.id);
      if (!part) continue;
      const cut = p.stats?.cut_edges ?? [0, 0, 0, 0];
      const n = p.verts.length/2, v = new Float32Array(n*STRIDE);
      for (let i = 0; i < n; i++) {
        const x = p.verts[2*i], y = p.verts[2*i + 1];
        const [, , az] = edgeTerms(x/aw, y/ah, cut, cfg.rampXY, cfg.rampZ, asp);
        v.set([x, y, p.bones[2*i], p.bones[2*i + 1], p.weights[2*i], p.weights[2*i + 1], p.pin[2*i], p.pin[2*i + 1],
          cfg.relief*(depthAt(x, y) - .45), az], i*STRIDE);
      }
      const m = { verts: v, tris: new Uint16Array(p.tris), tex: 'atlas', rect: part.rect, box: part.bboxPx };
      backs.push(m); fronts.push(m);
    }
  }
  for (const id of Object.keys(cfg.parts ?? {})) {
    const k = card.parts.items.findIndex(it => it.id === id), part = rig.parts.find(q => q.id === id);
    if (k < 0 || !part) continue;
    const img = partImgs[k], [x0, y0, x1, y1] = part.bboxPx, cut = touches(img), bi = idx(id);
    const g = gridMesh(aw, ah, x0, y0, x1, y1, cell*.6, coverage(img, aw, ah, 160), (x, y) => {
      const [px, py, az] = edgeTerms(x/aw, y/ah, cut, cfg.rampXY, cfg.rampZ, asp);
      return [x, y, bi, 0, 1, 0, px, py, cfg.relief*(depthAt(x, y) - .45), az];
    });
    const m = { ...g, tex: 'atlas', rect: part.rect, box: part.bboxPx };
    backs.push(m); fronts.push(m);
  }
  // painter's order: hidden fill of the parts, body, visible part pixels
  backs.forEach(m => layers.push({ mesh: m, layer: 1 }));
  layers.push({ mesh: bodyMesh, layer: 2 });
  fronts.forEach(m => layers.push({ mesh: m, layer: 0 }));

  const stats = { vertices: layers.reduce((s, l) => s + (l.layer === 1 ? 0 : l.mesh.verts.length/STRIDE), 0),
    triangles: layers.reduce((s, l) => s + (l.layer === 1 ? 0 : l.mesh.tris.length/3), 0), bones: bones.length };
  return { cfg, card, aw, ah, bones, layers, sk, stats, textures: { body: rig.body, atlas: rig.color, core: rig.core } };
}

// ---------- pose ----------
const mul = (P, Q) => [
  P[0]*Q[0] + P[1]*Q[3], P[0]*Q[1] + P[1]*Q[4], P[0]*Q[2] + P[1]*Q[5] + P[2],
  P[3]*Q[0] + P[4]*Q[3], P[3]*Q[1] + P[4]*Q[4], P[3]*Q[2] + P[4]*Q[5] + P[5],
];
function about(px, py, rot, s, sAxis) {               // R(rot)·S about (px, py)
  const c = Math.cos(rot*DEG), n = Math.sin(rot*DEG);
  let S = [1 + s, 0, 0, 0, 1 + s, 0];
  if (sAxis) { const [ux, uy] = sAxis; S = [1 + s*ux*ux, s*ux*uy, 0, s*ux*uy, 1 + s*uy*uy, 0]; }
  const RS = mul([c, -n, 0, n, c, 0], S);
  return [RS[0], RS[1], px - RS[0]*px - RS[1]*py, RS[3], RS[4], py - RS[3]*px - RS[4]*py];
}

// Bone uniforms (two vec4 per bone: a, b, tx, dz | c, d, ty, 0) for a behaviour pose.
export function boneUniforms(model, P) {
  const { bones, sk, cfg } = model;
  const W = [], Z = [];
  const A = new Float32Array(MAX_BONES*4), B = new Float32Array(MAX_BONES*4);
  const wing = P.wing;
  bones.forEach((b, i) => {
    const d = P.bones[b.id] ?? { rot: 0, tx: 0, ty: 0, s: 0, dz: 0 };
    let local, dz = d.dz;
    if (b.kind === 'wing') {
      const curve = sk.curves[b.curve];
      let f = wing.f + wing.amp*evalCurve(curve, wing.phase - b.lag);
      if (wing.flap) f += wing.flap.amp*evalCurve(curve, wing.flap.phase - b.lag);
      const [hx, hy] = b.head;
      let ux = b.tail[0] - hx, uy = b.tail[1] - hy;
      const L = Math.hypot(ux, uy) || 1;
      local = about(hx, hy, b.rot0 + b.rot*f, b.scale*f, [ux/L, uy/L]);
      dz += f*(b.parent === 0 ? cfg.wingZ.arm : cfg.wingZ.finger);   // the downstroke sweeps the tips forward
    } else {
      local = about(b.pivot[0], b.pivot[1], d.rot, d.s);
      local[2] += d.tx; local[5] += d.ty;
    }
    W[i] = b.parentIdx >= 0 ? mul(W[b.parentIdx], local) : local;
    Z[i] = (b.parentIdx >= 0 ? Z[b.parentIdx] : 0) + dz;
    A.set([W[i][0], W[i][1], W[i][2], Z[i]], i*4);
    B.set([W[i][3], W[i][4], W[i][5], 0], i*4);
  });
  return { A, B, rootDz: Z[0] };
}

// ---------- GL drawing (one instance per context) ----------
const VS = `attribute vec2 aPos, aBone, aW, aPin, aZ;
uniform vec4 uBA[${MAX_BONES}], uBB[${MAX_BONES}];
uniform vec2 uArtO; uniform float uArtS, uZs, uLift;
uniform mat3 uR; uniform vec2 uC, uHalf; uniform float uD, uMode;
uniform vec2 uL, uCard;
varying vec2 vRest; varying float vZ;
void bone(int i, out vec4 r0, out vec4 r1){
  r0 = uBA[0]; r1 = uBB[0];
  for (int k = 1; k < ${MAX_BONES}; k++) if (k == i) { r0 = uBA[k]; r1 = uBB[k]; }
}
void main(){
  vec4 a0, a1, b0, b1;
  bone(int(aBone.x + .5), a0, a1); bone(int(aBone.y + .5), b0, b1);
  vec3 h = vec3(aPos, 1.);
  vec2 p = aW.x*vec2(dot(a0.xyz, h), dot(a1.xyz, h)) + aW.y*vec2(dot(b0.xyz, h), dot(b1.xyz, h));
  float dz = aW.x*a0.w + aW.y*b0.w;
  p = mix(p, aPos, aPin);
  float z = aZ.y*max(uLift + aZ.x + dz, 0.)*uZs;
  vRest = aPos; vZ = z;
  vec3 q = vec3(uArtO + p*uArtS, z);
  if (uMode < .5) {
    vec3 r = uR*q;
    gl_Position = vec4((uC.x + r.x)/uHalf.x, -(uC.y + r.y)/uHalf.y, 0., (uD - r.z)/uD);
  } else {
    vec2 uv = (q.xy + uL*z)/uCard + .5;
    gl_Position = vec4(uv*2. - 1., 0., 1.);
  }
}`;

const FS = `precision highp float;
varying vec2 vRest; varying float vZ;
uniform sampler2D uTex, uCore;
uniform vec4 uRect, uBox; uniform float uLayer, uMode, uHasCore;
uniform vec2 uEye; uniform float uSheen, uTime;
vec3 spectrum(float t){ return .5 + .5*cos(6.28318*(t + vec3(0., .33, .67))); }
void main(){
  vec2 lu = (vRest - uBox.xy)/(uBox.zw - uBox.xy);
  float ok = step(0., lu.x)*step(lu.x, 1.)*step(0., lu.y)*step(lu.y, 1.);
  vec2 t = mix(uRect.xy, uRect.zw, clamp(lu, 0., 1.));
  vec4 c = texture2D(uTex, t)*ok;
  float k = uHasCore > .5 ? texture2D(uCore, t).r : 1.;
  float m = uLayer < .5 ? k : uLayer < 1.5 ? 1. - k : 1.;
  float a = c.a*m;
  if (uMode > .5) { a *= 1. - .45*clamp(vZ/160., 0., 1.); gl_FragColor = vec4(a); return; }
  // a little holographic sheen that moves with the eye, stronger the further the monster floats
  float ph = dot(vRest*.0012, vec2(.9, .55)) + uEye.x*1.6 + uEye.y*.9;
  float band = pow(max(0., 1. - abs(fract(ph) - .5)*2.), 4.);
  vec3 col = c.rgb + spectrum(ph*1.7)*band*uSheen*(.35 + .65*clamp(vZ/60., 0., 1.));
  gl_FragColor = vec4(col*a, a);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}
function texture(gl, src, mip) {
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  return t;
}

export function createMonsterDraw(gl, model) {
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  const U = {}, u = n => U[n] ??= gl.getUniformLocation(prog, n);
  const attrs = ['aPos', 'aBone', 'aW', 'aPin', 'aZ'].map(n => gl.getAttribLocation(prog, n));
  const tex = { body: texture(gl, model.textures.body), atlas: texture(gl, model.textures.atlas), core: texture(gl, model.textures.core) };
  const buffers = new Map();
  for (const { mesh } of model.layers) {
    if (buffers.has(mesh)) continue;
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, mesh.verts, gl.STATIC_DRAW);
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.tris, gl.STATIC_DRAW);
    buffers.set(mesh, { vb, ib, count: mesh.tris.length });
  }
  const { card, aw, ah } = model;
  const [ax, ay] = card.art_rect;

  // view: { mode: 0 camera | 1 shadow, cssW, cssH, R (mat3 col-major), C [x, y], half [w/2, h/2], d, L [x, y], eye, sheen }
  function draw(bonesU, view) {
    gl.useProgram(prog);
    gl.uniform4fv(u('uBA'), bonesU.A); gl.uniform4fv(u('uBB'), bonesU.B);
    const s = view.cssW/card.width;
    gl.uniform2f(u('uArtO'), (ax - card.width/2)*s, (ay - card.height/2)*s);
    gl.uniform1f(u('uArtS'), s);
    gl.uniform1f(u('uZs'), view.cssW/REF_W);
    gl.uniform1f(u('uLift'), model.cfg.lift);
    gl.uniform1f(u('uMode'), view.mode);
    gl.uniformMatrix3fv(u('uR'), false, view.R ?? [1, 0, 0, 0, 1, 0, 0, 0, 1]);
    gl.uniform2fv(u('uC'), view.C ?? [0, 0]);
    gl.uniform2fv(u('uHalf'), view.half ?? [1, 1]);
    gl.uniform1f(u('uD'), view.d ?? 1400);
    gl.uniform2fv(u('uL'), view.L ?? [0, 0]);
    gl.uniform2f(u('uCard'), view.cssW, view.cssH);
    gl.uniform2fv(u('uEye'), view.eye ?? [0, 0]);
    gl.uniform1f(u('uSheen'), view.sheen ?? 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex.core); gl.uniform1i(u('uCore'), 1);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    attrs.forEach(l => gl.enableVertexAttribArray(l));
    for (const { mesh, layer } of model.layers) {
      const b = buffers.get(mesh);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[mesh.tex]); gl.uniform1i(u('uTex'), 0);
      gl.uniform1f(u('uHasCore'), mesh.tex === 'atlas' ? 1 : 0);
      gl.uniform1f(u('uLayer'), layer);
      gl.uniform4fv(u('uRect'), mesh.rect);
      gl.uniform4fv(u('uBox'), mesh.box);
      gl.bindBuffer(gl.ARRAY_BUFFER, b.vb);
      attrs.forEach((l, j) => gl.vertexAttribPointer(l, 2, gl.FLOAT, false, STRIDE*4, j*8));
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.ib);
      gl.drawElements(gl.TRIANGLES, b.count, gl.UNSIGNED_SHORT, 0);
    }
    attrs.forEach(l => gl.disableVertexAttribArray(l));
    gl.disable(gl.BLEND);
  }
  return { draw };
}

// CSS camera of .stage/.card3d: card-local point p → R·p (rotateX(rx)·rotateY(ry)), then perspective about the
// stage centre. Returns the column-major mat3 and whether the front face looks at the viewer.
export function cssRotation(rxDeg, ryDeg) {
  const a = rxDeg*DEG, b = ryDeg*DEG, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  // RX = [[1,0,0],[0,ca,-sa],[0,sa,ca]], RY = [[cb,0,sb],[0,1,0],[-sb,0,cb]]; M = RX·RY
  const M = [[cb, 0, sb], [sa*sb, ca, -sa*cb], [-ca*sb, sa, ca*cb]];
  return { R: [M[0][0], M[1][0], M[2][0], M[0][1], M[1][1], M[2][1], M[0][2], M[1][2], M[2][2]], front: M[2][2] > 0 };
}

// Overlay canvas over the stage (one per page; replaced when another card opens).
let current = null;
export function clearOverlay() { current?.remove(); current = null; }
export function createOverlay(cardCanvas, model) {
  const stage = cardCanvas.closest('.stage'), card3d = cardCanvas.closest('.card3d');
  if (!stage || !card3d) throw new Error('no stage');
  current?.remove();
  const canvas = document.createElement('canvas');
  canvas.className = 'popout-layer';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, { position: 'absolute', left: '0', top: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '2' });
  stage.append(canvas);
  current = canvas;
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: true });
  if (!gl) throw new Error('no WebGL for the overlay');
  const drawer = createMonsterDraw(gl, model);
  const persp = parseFloat(getComputedStyle(stage).perspective) || 1400;

  return {
    canvas,
    render(bonesU, rot, eye, sheen) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const sw = stage.clientWidth, sh = stage.clientHeight;
      const w = Math.round(sw*dpr), h = Math.round(sh*dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const { R, front } = cssRotation(rot[0], rot[1]);
      if (!front || stage.closest('[hidden]')) return;
      const cssW = card3d.offsetWidth, cssH = card3d.offsetHeight;
      const C = [card3d.offsetLeft + cssW/2 - sw/2, card3d.offsetTop + cssH/2 - sh/2];
      drawer.draw(bonesU, { mode: 0, cssW, cssH, R, C, half: [sw/2, sh/2], d: persp, eye, sheen });
    },
    remove() { canvas.remove(); if (current === canvas) current = null; },
  };
}
