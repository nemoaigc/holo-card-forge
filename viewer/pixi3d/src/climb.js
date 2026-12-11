// Climb-out mode (?mode=climb, or #slug?mode=climb): the monster climbs out of the art window as a hand-drawn frame
// sequence (pipeline/climb_frames.py). Every frame is ONE drawing of what is still inside the window and what has come
// out over the frame, displaced by its own z field (world units, from the frame's depth map and the climb schedule):
// body behind the card face is only seen through the window (depth test against the face + window clip), body in
// front of it covers the frame. So the card turns with real parallax on every frame, and the window empties as he
// leaves (the background plane shows through).
// Click: play; click again: replay. After the last frame he holds it with a slow breath and a drifting camera.
import { Container3D, Geometry3D, Material3D, Mesh3D } from '@pixi/3d';
import { Assets } from 'pixi.js';
import { foilBit, windowClipBit } from './holo.js';
import { CAM_Z } from './rig.js';

const CELL = 8;              // grid cell, art px
const DEG = Math.PI / 180;
const comp = z => (CAM_Z - z) / CAM_Z;

function pixels(url) {
  return new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(img, 0, 0);
      ok({ w: img.width, h: img.height, d: g.getImageData(0, 0, img.width, img.height).data });
    };
    img.onerror = () => fail(new Error('load ' + url));
    img.src = url;
  });
}

// One displaced grid over the frame's crop. z comes 16-bit in R/G of frame_KK_z.png, scaled to [zmin, zmax].
function buildFrame(f, rgba, zpx, space) {
  const [x0, y0, x1, y1] = f.box, w = x1 - x0, h = y1 - y0;
  const [zmin, zmax] = f.z;
  const zAt = (x, y) => {
    const i = (Math.min(h - 1, Math.max(0, Math.round(y))) * w + Math.min(w - 1, Math.max(0, Math.round(x)))) * 4;
    return zmin + (zmax - zmin) * (zpx.d[i] * 256 + zpx.d[i + 1]) / 65535;
  };
  const nx = Math.ceil(w / CELL), ny = Math.ceil(h / CELL);
  const occ = new Uint8Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let hit = 0;
    for (let y = j * CELL; y < Math.min(h, (j + 1) * CELL) && !hit; y += 2)
      for (let x = i * CELL; x < Math.min(w, (i + 1) * CELL); x += 2) if (rgba.d[(y * w + x) * 4 + 3] > 24) { hit = 1; break; }
    occ[j * nx + i] = hit;
  }
  const vid = new Int32Array((nx + 1) * (ny + 1)).fill(-1);
  let nv = 0;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (occ[j * nx + i])
    for (const [a, b] of [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]]) if (vid[b * (nx + 1) + a] < 0) vid[b * (nx + 1) + a] = nv++;
  const pos = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), uvs = new Float32Array(nv * 2);
  for (let b = 0; b <= ny; b++) for (let a = 0; a <= nx; a++) {
    const v = vid[b * (nx + 1) + a];
    if (v < 0) continue;
    const lx = Math.min(w, a * CELL), ly = Math.min(h, b * CELL), X = x0 + lx, Y = y0 + ly;
    const z = zAt(lx, ly);
    pos[v * 3] = space.x(X) * comp(z); pos[v * 3 + 1] = space.y(Y) * comp(z); pos[v * 3 + 2] = z;
    uvs[v * 2] = lx / w; uvs[v * 2 + 1] = ly / h;
    const g = 6;
    const dzx = (zAt(lx + g, ly) - zAt(lx - g, ly)) / (2 * g * space.s);
    const dzy = -(zAt(lx, ly + g) - zAt(lx, ly - g)) / (2 * g * space.s);
    const il = 1 / Math.hypot(dzx, dzy, 1);
    nrm[v * 3] = -dzx * il; nrm[v * 3 + 1] = -dzy * il; nrm[v * 3 + 2] = il;
  }
  const idx = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (occ[j * nx + i]) {
    const a = vid[j * (nx + 1) + i], b = vid[j * (nx + 1) + i + 1], c = vid[(j + 1) * (nx + 1) + i], d = vid[(j + 1) * (nx + 1) + i + 1];
    idx.push(a, c, b, b, c, d);
  }
  return new Geometry3D({ positions: pos, normals: nrm, uvs, indices: new Uint32Array(idx), quantizeNormals: false });
}

export async function runClimb(o) {
  const { app, view, card, cam, space, stage, particles, bloom, sun, bgMat, clipped, clipWin, JOB, CAPTURE, Q, selfLight } = o;
  const DIR = `${JOB}layers/climb/`;
  const meta = await fetch(DIR + 'climb.json').then(r => {
    if (!r.ok) throw new Error('缺少爬出帧：python3 pipeline/climb_frames.py');
    return r.json();
  });
  const fps = meta.fps || 12;
  const body = new Container3D();
  card.addChild(body);
  const shadowMat = new Material3D({ alphaMode: 'mask', alpha: 0, doubleSided: true });
  const frames = [];
  let texBytes = 0, verts = 0;
  await Promise.all(meta.frames.map(async (f, k) => {
    const name = `frame_${String(k).padStart(2, '0')}`;
    const [tex, rgba, zpx] = await Promise.all([Assets.load(`${DIR}${name}.png`), pixels(`${DIR}${name}.png`), pixels(`${DIR}${name}_z.png`)]);
    const geometry = buildFrame(f, rgba, zpx, space);
    const mat = new Material3D({
      baseColorTexture: tex, alphaMode: 'blend', doubleSided: true, roughness: Number(Q.get('rough')) || .4, metallic: .1,
      emissive: { texture: tex, color: 0xffffff, strength: selfLight }, extraBits: [foilBit, windowClipBit],
    });
    mat.data.foil = 0; mat.data.foilMix = [0, 0, 0, 1];
    const mesh = new Mesh3D({ geometry, material: mat, castShadow: false, receiveShadow: true });
    const caster = new Mesh3D({ geometry, material: shadowMat, castShadow: true, receiveShadow: false });
    mesh.visible = caster.visible = false;
    frames[k] = { f, mesh, caster, mat };
    texBytes += rgba.w * rgba.h * 4;
    verts += geometry.positions.length / 3;
  }));
  for (const x of frames) body.addChild(x.caster, x.mesh);
  clipped.push(...frames.map(x => x.mat));
  window.__verts = verts;
  window.__texMB = texBytes / 1048576;

  // timeline: ticks at fps, each frame held `hold` ticks
  const start = [];
  let total = 0;
  for (const x of frames) { start.push(total); total += x.f.hold || 1; }
  const fxAt = new Map((meta.fx || []).map(e => [e.at, e]));
  const S = { t: 0, playing: false, k: 0, shown: -1, shake: 0, flash: 0, idle: 0 };
  const show = k => {
    if (k === S.shown) return;
    for (const [i, x] of frames.entries()) x.mesh.visible = x.caster.visible = i === k;
    S.shown = k;
    const e = fxAt.get(k);
    if (e && S.playing) {
      S.shake = Math.max(S.shake, e.shake || 0);
      S.flash = Math.max(S.flash, e.flash || 0);
      for (const [X, Y] of e.dust || []) {
        const w = toWorld([space.x(X), space.y(Y), .03]);
        particles.burst('dust', w, e.n || 10, e.s || .5);
      }
    }
  };
  const play = () => { S.t = 0; S.playing = true; S.idle = 0; S.shown = -1; };
  show(0);

  // ---- input: tilt follows the pointer; click plays / replays ----
  const rot = { x: 0, y: 0, tx: 0, ty: 0 };
  const pose = Q.get('pose')?.split(',').map(Number);
  if (pose) { rot.x = rot.tx = pose[0]; rot.y = rot.ty = pose[1]; }
  let lastInput = -1e9;
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    rot.ty = ((e.clientX - r.left) / r.width * 2 - 1) * 26; rot.tx = ((e.clientY - r.top) / r.height * 2 - 1) * 16;
    lastInput = performance.now();
  });
  stage.addEventListener('click', play);

  const updateClip = () => {
    const m = card.getGlobalTransform ? card.getGlobalTransform() : card.worldTransform;
    const e = m.elements ?? m.data ?? m;
    const r0 = [e[0], e[1], e[2], 0], r1 = [e[4], e[5], e[6], 0], r2 = [e[8], e[9], e[10], 0];
    const c = cam.position, C = [r0[0] * c.x + r0[1] * c.y + r0[2] * c.z, r1[0] * c.x + r1[1] * c.y + r1[2] * c.z, r2[0] * c.x + r2[1] * c.y + r2[2] * c.z, 0];
    for (const mt of clipped) { mt.data.clipR0 = r0; mt.data.clipR1 = r1; mt.data.clipR2 = r2; mt.data.clipCam = C; mt.data.clipWin = clipWin; }
  };
  function toWorld(q) {
    const g = card.getGlobalTransform ? card.getGlobalTransform() : card.worldTransform;
    const e = g.elements ?? g.data ?? g;
    return [0, 1, 2].map(i => e[i] * q[0] + e[4 + i] * q[1] + e[8 + i] * q[2] + e[12 + i]);
  }
  const DEG2 = DEG;
  function toScreen(w) {
    const r = stage.getBoundingClientRect(), c = cam.position, t = { x: 0, y: 0, z: 0 };
    let f = [t.x - c.x, t.y - c.y, t.z - c.z];
    const fl = Math.hypot(...f); f = f.map(v => v / fl);
    let rt = [-f[2], 0, f[0]];
    const rl = Math.hypot(...rt); rt = rt.map(v => v / rl);
    const up = [rt[1] * f[2] - rt[2] * f[1], rt[2] * f[0] - rt[0] * f[2], rt[0] * f[1] - rt[1] * f[0]];
    const d = [w[0] - c.x, w[1] - c.y, w[2] - c.z];
    const x = d[0] * rt[0] + d[1] * rt[1] + d[2] * rt[2], y = d[0] * up[0] + d[1] * up[1] + d[2] * up[2], z = d[0] * f[0] + d[1] * f[1] + d[2] * f[2];
    const tf = Math.tan(cam.fov * DEG2 / 2);
    return [r.width / 2 + x / (z * tf * r.width / r.height) * r.width / 2, r.height / 2 - y / (z * tf) * r.height / 2];
  }

  // breathing pivot: the feet of the last frame (bottom of its box), card-local
  const last = frames[frames.length - 1].f;
  const feetY = space.y(last.box[3]), idle = meta.idle || {};
  let seed = 9;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 - .5; };
  const prof = window.__prof = { ms: 0 };
  const frame = (dt, now) => {
    const t0 = performance.now();
    if (!pose && !CAPTURE && now - lastInput > 2500) {
      rot.tx = Math.sin(now / 1500) * 7; rot.ty = Math.sin(now / 2100) * 18;
    }
    const k = 1 - Math.exp(-dt * 7);
    rot.x += (rot.tx - rot.x) * k; rot.y += (rot.ty - rot.y) * k;
    card.rotation.set(rot.x * DEG, rot.y * DEG, 0);
    if (S.playing) {
      S.t += dt;
      const tick = Math.floor(S.t * fps);
      let i = 0;
      while (i + 1 < frames.length && start[i + 1] <= tick) i++;
      show(i);
      if (tick >= total) { S.playing = false; S.idle = 0; if (Q.has('loop')) setTimeout(play, 300); }
    } else if (S.shown === frames.length - 1) S.idle += dt;
    // after the climb: a slow breath about the feet and a drifting camera (no extra drawings)
    const br = S.shown === frames.length - 1 ? Math.min(1, S.idle / .6) : 0;
    const ph = S.idle * 2 * Math.PI / (idle.period || 2.6);
    const sy = 1 + br * (idle.breath ?? .012) * Math.sin(ph), sx = 1 + br * (idle.breath ?? .012) * .45 * Math.sin(ph);
    body.scale.set(sx, sy, 1);
    body.position.y = feetY * (1 - sy);
    S.shake *= Math.exp(-dt * 7);
    S.flash *= Math.exp(-dt * 2.5);
    const sh = S.shake;
    card.position.set(rnd() * .02 * sh, rnd() * .02 * sh, 0);
    const climbing = S.playing ? Math.min(1, S.t * fps / Math.max(1, start[Math.min(frames.length - 1, 8)])) : 0;
    if (bgMat.emissive) bgMat.emissive.strength = .5 + S.flash * 1.4 + (S.playing ? .35 * Math.sin(Math.PI * climbing) : 0);
    bloom.intensity = .7 + S.flash * .5;
    const drift = br * (idle.cam ?? 1);
    cam.position.set(.05 * drift * Math.sin(S.idle * .5), .03 * drift * Math.sin(S.idle * .37), CAM_Z - .1 * drift * (1 - Math.cos(S.idle * .3)));
    cam.lookAt({ x: 0, y: 0, z: 0 });
    updateClip();
    particles.update(dt, toScreen);
    sun.position.set(-2.6 + Math.sin(now / 4000) * 1.2, 3.4, 6);
    sun.lookAt({ x: 0, y: 0, z: 0 });
    prof.ms += (performance.now() - t0 - prof.ms) * .05;
  };

  if (CAPTURE) {
    window.cap = {
      S, rot, total, fps, start,
      play, show: k => { S.playing = false; show(k); },
      step(dt, n = 1) { for (let i = 0; i < n; i++) frame(dt, 0); app.render(); },
      setRot(x, y) { rot.x = rot.tx = x; rot.y = rot.ty = y; },
    };
    frame(0, 0); app.render();
    window.captureReady = true;
  } else {
    app.ticker.add(t => frame(Math.min(t.deltaMS, 50) / 1000, performance.now()));
    if (Q.has('autoplay') || Q.has('loop')) setTimeout(play, 600);
  }
  window.__fps = { frames: 0, t0: performance.now() };
  app.ticker.add(() => { window.__fps.frames++; });
}
