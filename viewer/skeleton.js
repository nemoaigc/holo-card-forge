// Spine-style skinned-mesh pass for rig parts (experiment: Blue-Eyes wings).
//
// Data: cards/jobs/<slug>/layers/parts/skeleton.json, written by pipeline/skeleton.py — a triangle mesh per part
// (rest positions in art-window pixels), a bone chain (root → arm → fingers), two bone indices + weights and a
// per-axis edge pin per vertex, and keyframed curves.
//
// Frame structure (all WebGL1):
//   1. JS forward kinematics: every bone gets a 2×3 affine (rotation + scale along the bone about its rest head,
//      composed with its parent; bone 0 is the root that carries the body bob).
//   2. Mesh pass: the meshes are drawn with linear blend skinning in the vertex shader into three render targets
//      that cover the art window plus a margin (so wings can leave the window when the monster pops out):
//        FRONT  premultiplied colour × core (pixels that are visible in the original art)
//        BACK   premultiplied colour × (1 − core) (locally filled pixels hidden behind the body)
//        AUX    r = structure line × coverage, g = front coverage (contour glow follows the wing),
//               b = any coverage (mipmapped: a coarse level is the wings' soft shadow on the scene)
//      Targets are power-of-two so AUX can have mipmaps in WebGL1.
//      Pinned vertices keep the coordinate perpendicular to the window edge that cuts the part, so a cut wing
//      tip slides along the edge instead of exposing the straight cut.
//   3. The main full-screen pass (holo.js) samples the targets at the parallax/breathing/spring-displaced monster
//      UV, exactly where it used to sample the body, so every existing effect still applies to the wings.

const VS = `attribute vec2 aPos; attribute vec2 aBone; attribute vec2 aW; attribute vec2 aPin;
uniform vec4 uBA[13], uBB[13];
uniform vec2 uArt; uniform float uM;
varying vec2 vRest;
vec2 xf(int i, vec2 p){
  vec4 r0 = uBA[0], r1 = uBB[0];
  for (int k = 1; k < 13; k++) if (k == i) { r0 = uBA[k]; r1 = uBB[k]; }
  return vec2(dot(r0.xyz, vec3(p, 1.)), dot(r1.xyz, vec3(p, 1.)));
}
void main(){
  vec2 p = aW.x*xf(int(aBone.x + .5), aPos) + aW.y*xf(int(aBone.y + .5), aPos);
  p = mix(p, aPos, aPin);
  vRest = aPos;
  vec2 uv = (p/uArt + uM)/(1. + 2.*uM);
  gl_Position = vec4(uv*2. - 1., 0., 1.);
}`;

const FS = `precision highp float;
varying vec2 vRest;
uniform sampler2D uColor, uCore, uStr;
uniform vec4 uRect, uBox; uniform vec2 uArt; uniform float uMode;
void main(){
  vec2 lu = (vRest - uBox.xy)/(uBox.zw - uBox.xy);
  float ok = step(0., lu.x)*step(lu.x, 1.)*step(0., lu.y)*step(lu.y, 1.);
  vec2 t = mix(uRect.xy, uRect.zw, clamp(lu, 0., 1.));
  vec4 c = texture2D(uColor, t)*ok;
  c.rgb *= c.a;
  float k = texture2D(uCore, t).r;
  if (uMode < .5) gl_FragColor = c*k;
  else if (uMode < 1.5) gl_FragColor = c*(1. - k);
  else { float cov = c.a*k; gl_FragColor = vec4(texture2D(uStr, vRest/uArt).r*cov, cov, c.a, cov); }
}`;

export const MARGIN = .12;     // render-target margin around the art window (art UV)
const MAX_BONES = 13;          // root + 12
const DEG = Math.PI/180;

const EASE = {
  linear: u => u,
  in: u => u*u*u,
  out: u => 1 - (1 - u)**3,
  inout: u => u*u*(3 - 2*u),
};

export function evalCurve(keys, x) {
  x -= Math.floor(x);
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0, e] = keys[i], [t1, v1] = keys[i + 1];
    if (x <= t1) return v0 + (v1 - v0)*EASE[e](t1 > t0 ? (x - t0)/(t1 - t0) : 1);
  }
  return keys[keys.length - 1][1];
}

// Affine as [a, b, tx, c, d, ty]
const mul = (P, Q) => [
  P[0]*Q[0] + P[1]*Q[3], P[0]*Q[1] + P[1]*Q[4], P[0]*Q[2] + P[1]*Q[5] + P[2],
  P[3]*Q[0] + P[4]*Q[3], P[3]*Q[1] + P[4]*Q[4], P[3]*Q[2] + P[4]*Q[5] + P[5],
];
const ID = [1, 0, 0, 0, 1, 0];

// World affine of every bone at time t (seconds). Index 0 is the root.
export function pose(sk, t, anim = true) {
  const out = [ID];
  const ph = t/sk.cycle;
  const [aw, ah] = sk.art;
  const fr = anim ? evalCurve(sk.curves[sk.root.curve], ph - sk.root.lag) : 0;
  out[0] = [1, 0, sk.root.bob[0]*aw*fr, 0, 1, sk.root.bob[1]*ah*fr];
  for (const b of sk.bones) {
    const f = anim ? evalCurve(sk.curves[b.curve], ph - b.lag) : 0;
    const th = (b.rot0 + b.rot*f)*DEG, s = 1 + b.scale*f;
    const [hx, hy] = b.head;
    let ux = b.tail[0] - hx, uy = b.tail[1] - hy;
    const L = Math.hypot(ux, uy) || 1; ux /= L; uy /= L;
    // S = I + (s − 1)·u·uᵀ (scale along the bone), then R(θ), about the head
    const S = [1 + (s - 1)*ux*ux, (s - 1)*ux*uy, 0, (s - 1)*ux*uy, 1 + (s - 1)*uy*uy, 0];
    const c = Math.cos(th), sn = Math.sin(th);
    const RS = mul([c, -sn, 0, sn, c, 0], S);
    const local = [RS[0], RS[1], hx - RS[0]*hx - RS[1]*hy, RS[3], RS[4], hy - RS[3]*hx - RS[4]*hy];
    out.push(mul(out[b.parent], local));
  }
  return out;
}

export async function loadSkeleton(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`skeleton ${r.status}`);
  const sk = await r.json();
  if (sk.version !== 1 || sk.bones.length + 1 > MAX_BONES) throw new Error('unsupported skeleton');
  return sk;
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function texture(gl, src) {
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  return t;
}

// The structure (contour line) layer without the parts' visible pixels: the static wing outlines would otherwise
// glow where the wing no longer is. The moving wings get their lines from the AUX target.
export function bodyStructure(strImg, coreImgs) {
  const w = strImg.naturalWidth || strImg.width, h = strImg.naturalHeight || strImg.height;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(strImg, 0, 0);
  const s = x.getImageData(0, 0, w, h);
  for (const img of coreImgs) {
    const k = document.createElement('canvas'); k.width = w; k.height = h;
    const kx = k.getContext('2d', { willReadFrequently: true });
    kx.drawImage(img, 0, 0, w, h);
    const d = kx.getImageData(0, 0, w, h).data;
    for (let i = 0; i < d.length; i += 4) {
      const keep = 1 - d[i]/255;
      s.data[i] *= keep; s.data[i + 1] *= keep; s.data[i + 2] *= keep;
    }
  }
  x.putImageData(s, 0, 0);
  return c;
}

// rig: { color, core (atlas canvases), parts: [{ id, rect, bboxPx }] } from rigs.js; str: structure image.
export function createSkeletonPass(gl, sk, rig, str) {
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  const U = n => gl.getUniformLocation(prog, n);
  const A = ['aPos', 'aBone', 'aW', 'aPin'].map(n => gl.getAttribLocation(prog, n));
  const [aw, ah] = sk.art;

  const tex = { color: texture(gl, rig.color), core: texture(gl, rig.core), str: texture(gl, str) };
  const meshes = sk.parts.map(p => {
    const part = rig.parts.find(q => q.id === p.id);
    if (!part) return null;
    const n = p.verts.length/2, data = new Float32Array(n*8);
    for (let i = 0; i < n; i++) {
      data.set([p.verts[2*i], p.verts[2*i + 1], p.bones[2*i], p.bones[2*i + 1],
        p.weights[2*i], p.weights[2*i + 1], p.pin[2*i], p.pin[2*i + 1]], i*8);
    }
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(p.tris), gl.STATIC_DRAW);
    return { vb, ib, count: p.tris.length, rect: part.rect, box: part.bboxPx };
  }).filter(Boolean);

  // render targets
  const targets = [0, 1, 2].map(() => ({ tex: gl.createTexture(), fb: gl.createFramebuffer() }));
  let size = [0, 0];
  function ensure(w, h) {
    if (size[0] === w && size[1] === h) return;
    size = [w, h];
    gl.activeTexture(gl.TEXTURE0);
    for (const t of targets) {
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      const min = t === targets[2] ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR;
      if (t === targets[2]) gl.generateMipmap(gl.TEXTURE_2D);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  ensure(4, 4);   // valid textures before the first draw

  const BA = new Float32Array(MAX_BONES*4), BB = new Float32Array(MAX_BONES*4);

  // Draw the deformed meshes. artPx = art-window size in device pixels (sets the target resolution).
  // Changes the program, texture bindings (any unit), viewport and vertex attributes: the caller restores them.
  function draw(t, anim, artPx, withAux) {
    const k = 1 + 2*MARGIN;
    const pot = v => 2**Math.round(Math.log2(Math.max(256, Math.min(2048, v))));
    const w = pot(artPx[0]*k*1.25), h = pot(artPx[1]*k*1.25);
    ensure(w, h);
    const M = pose(sk, t, anim);
    BA.fill(0); BB.fill(0);
    M.forEach((m, i) => { BA.set([m[0], m[1], m[2], 0], i*4); BB.set([m[3], m[4], m[5], 0], i*4); });
    gl.useProgram(prog);
    gl.uniform4fv(U('uBA'), BA); gl.uniform4fv(U('uBB'), BB);
    gl.uniform2f(U('uArt'), aw, ah); gl.uniform1f(U('uM'), MARGIN);
    [['uColor', tex.color], ['uCore', tex.core], ['uStr', tex.str]].forEach(([n, tx], i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx); gl.uniform1i(U(n), i);
    });
    gl.viewport(0, 0, w, h);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    A.forEach(l => gl.enableVertexAttribArray(l));
    targets.forEach((tg, mode) => {
      if (mode === 2 && !withAux) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, tg.fb);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(U('uMode'), mode);
      for (const m of meshes) {
        gl.bindBuffer(gl.ARRAY_BUFFER, m.vb);
        A.forEach((l, j) => gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 32, j*8));
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib);
        gl.uniform4f(U('uRect'), ...m.rect);
        gl.uniform4f(U('uBox'), ...m.box);
        gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
      }
    });
    A.forEach(l => gl.disableVertexAttribArray(l));
    gl.disable(gl.BLEND);
    if (withAux) { gl.bindTexture(gl.TEXTURE_2D, targets[2].tex); gl.generateMipmap(gl.TEXTURE_2D); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return M[0];
  }

  return { draw, targets: targets.map(t => t.tex), bodyOffset: M0 => [M0[2]/aw, M0[5]/ah] };
}
