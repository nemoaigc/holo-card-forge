// Climb-out mode (?mode=climb, or #slug?mode=climb): the monster climbs out of the art window as a hand-drawn frame
// sequence (pipeline/climb_frames.py). Every frame is ONE drawing of what is still inside the window and what has come
// out over the frame, displaced by its own z field (world units, from the frame's depth map and the climb schedule):
// body behind the card face is only seen through the window (depth test against the face + window clip), body in
// front of it covers the frame. So the card turns with real parallax on every frame, and the window empties as he
// leaves (the background plane shows through).
// Each frame has two layers, each its own displaced mesh: the body, and what stands in front of it (arms, fists,
// shoulder pads, a raised knee), so a turned card does not stretch a rubber sheet between an arm and the chest.
// At rest the card shows the printed art; on play it fades into the redrawn frame 0, then the timeline runs
// ([frame, ticks] at 12 fps; crouch frames breathe). Textures are KTX2 (UASTC → BC7/ASTC/ETC2 on the GPU) unless
// ?png=1. Click: play; click again: replay. After the last frame he holds it with a slow breath and a drifting camera.
import { Container3D, Geometry3D, Material3D, Mesh3D } from '@pixi/3d';
import { Assets, setKTXTranscoderPath } from 'pixi.js';
import 'pixi.js/ktx2';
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
function buildFrame(f, zpx, space) {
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
      for (let x = i * CELL; x < Math.min(w, (i + 1) * CELL); x += 2) if (zpx.d[(y * w + x) * 4 + 2] > 24) { hit = 1; break; }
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
  const M = { ...(meta.material || {}) };
  for (const k of ['self', 'light', 'rough', 'metal']) if (Q.has('m' + k)) M[k] = Number(Q.get('m' + k));      // tuning
  const useKtx = meta.ktx2 && !Q.has('png');
  if (useKtx) {
    const base = new URL('./ktx/', import.meta.url).href;
    setKTXTranscoderPath({ jsUrl: base + 'libktx.js', wasmUrl: base + 'libktx.wasm' });
  }
  const body = new Container3D();
  card.addChild(body);
  const shadowMat = new Material3D({ alphaMode: 'mask', alpha: 0, doubleSided: true });
  let texBytes = 0, verts = 0;
  // GPU bytes per texel: block-compressed (BC7 / ASTC 4×4 / ETC2 RGBA) is 1, RGBA8 is 4
  const bpp = useKtx ? 1 : 4;
  const layer = async (L, name, order) => {
    const [tex, zpx] = await Promise.all([Assets.load(`${DIR}${name}.${useKtx ? 'ktx2' : 'png'}`), pixels(`${DIR}${name}_z.png`)]);
    const geometry = buildFrame(L, zpx, space);
    const mat = new Material3D({
      baseColorTexture: tex, alphaMode: 'blend', doubleSided: true, roughness: M.rough ?? .9, metallic: M.metal ?? 0,
      emissive: { texture: tex, color: 0xffffff, strength: M.self ?? selfLight }, extraBits: [foilBit, windowClipBit],
    });
    const lit = M.light ?? 1;
    mat.data.foil = 0; mat.data.foilMix = [0, 0, 0, 1];
    const mesh = new Mesh3D({ geometry, material: mat, castShadow: false, receiveShadow: true });
    mesh.position.z = order * 4e-4;            // blended sort: body, then its front layer
    const caster = new Mesh3D({ geometry, material: shadowMat, castShadow: true, receiveShadow: false });
    mesh.visible = caster.visible = false;
    texBytes += L.tex[0] * L.tex[1] * bpp;
    verts += geometry.positions.length / 3;
    const set = (on, k = 1) => {
      mesh.visible = caster.visible = on && k > .002;
      caster.castShadow = k > .5;
      mat.data.baseColor = [lit, lit, lit, k];
      mat.emissive.strength = (M.self ?? selfLight) * k;
    };
    return { mesh, caster, mat, set };
  };
  const frames = await Promise.all(meta.frames.map(async (f, k) => {
    const id = `frame_${String(k).padStart(2, '0')}`;
    const parts = [];
    if (f.body) parts.push(await layer(f.body, `${id}_body`, 2 * k));
    if (f.front) parts.push(await layer(f.front, `${id}_front`, 2 * k + 1));
    return { parts, set: (on, a) => parts.forEach(p => p.set(on, a)) };
  }));
  const orig = await layer(meta.orig, 'frame_orig', -1);
  const all = [orig, ...frames.flatMap(x => x.parts)];
  for (const x of all) body.addChild(x.caster, x.mesh);
  clipped.push(...all.map(x => x.mat));
  window.__verts = verts;
  window.__texMB = texBytes / 1048576;
  window.__texFormat = useKtx ? 'ktx2' : 'png';

  // timeline: [frame, ticks] at fps, after the fade from the printed art
  const TL = meta.timeline;
  const start = [];
  let total = 0;
  for (const [, n] of TL) { start.push(total); total += n; }
  const fade = meta.fade_in || 0;
  const pant = new Set(meta.pant?.frames || []);
  const fxAt = new Map((meta.fx || []).map(e => [e.at, e]));
  const S = { t: 0, playing: false, entry: -1, shown: -1, shake: 0, flash: 0, idle: 0, pant: 0 };
  const fired = new Set();
  const showFrame = (k, a = 1) => {
    for (const [i, x] of frames.entries()) x.set(i === k, a);
    S.shown = k;
  };
  const rest = () => { orig.set(true, 1); showFrame(-1); S.shown = -1; };
  const enter = (i) => {
    if (i === S.entry) return;
    S.entry = i;
    const k = TL[i][0];
    showFrame(k);
    const e = fxAt.get(k);
    if (e && S.playing && !fired.has(k)) {
      fired.add(k);
      S.shake = Math.max(S.shake, e.shake || 0);
      S.flash = Math.max(S.flash, e.flash || 0);
      for (const [X, Y] of e.dust || []) {
        const w = toWorld([space.x(X), space.y(Y), .03]);
        particles.burst('dust', w, e.n || 10, e.s || .5);
      }
    }
  };
  const play = () => { S.t = 0; S.playing = true; S.idle = 0; S.entry = -1; fired.clear(); rest(); };
  rest();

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
  const lastF = meta.frames[TL[TL.length - 1][0]].body;
  const feetY = space.y(lastF.box[3]), idle = meta.idle || {};
  const crouchY = space.y(meta.frames[[...pant][0] ?? 0]?.body.box[3] ?? 0);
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
      if (S.t < fade) {
        const u = S.t / fade, k2 = u * u * (3 - 2 * u);
        orig.set(true, 1 - k2);
        showFrame(TL[0][0], k2);
      } else {
        orig.set(false);
        const tick = Math.floor((S.t - fade) * fps);
        let i = 0;
        while (i + 1 < TL.length && start[i + 1] <= tick) i++;
        enter(i);
        if (tick >= total) { S.playing = false; S.idle = 0; if (Q.has('loop')) setTimeout(play, 300); }
      }
    } else if (S.shown === TL[TL.length - 1][0]) S.idle += dt;
    // crouching (pant frames) he breathes hard; after the climb a slow breath
    S.pant += dt;
    // after the climb: a slow breath about the feet and a drifting camera (no extra drawings)
    const last = TL[TL.length - 1][0];
    const br = S.shown === last && !S.playing ? Math.min(1, S.idle / .6) : 0;
    const hard = S.playing && pant.has(S.shown) ? 1 : 0;
    const ph = br ? S.idle * 2 * Math.PI / (idle.period || 2.6) : S.pant * 2 * Math.PI / .9;
    const amp = br * (idle.breath ?? .012) + hard * (meta.pant?.breath ?? .015);
    const sy = 1 + amp * Math.sin(ph), sx = 1 + amp * .45 * Math.sin(ph);
    const fy = hard ? crouchY : feetY;
    body.scale.set(sx, sy, 1);
    body.position.y = fy * (1 - sy);
    S.shake *= Math.exp(-dt * 7);
    S.flash *= Math.exp(-dt * 2.5);
    const sh = S.shake;
    card.position.set(rnd() * .02 * sh, rnd() * .02 * sh, 0);
    const climbing = S.playing ? Math.min(1, Math.max(0, S.t - fade) * fps / Math.max(1, start[Math.min(TL.length - 1, 10)])) : 0;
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
      S, rot, total, fps, start, fade,
      play, show: k => { S.playing = false; orig.set(k < 0); showFrame(k); }, rest,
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
