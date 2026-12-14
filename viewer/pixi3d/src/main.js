// PixiJS 3D experiment: a monster as lit, shadow-casting depth planes leaning out of a recessed art window.
// The card comes from #slug or ?card=slug (default Blue-Eyes); its rig, plane stack and behaviour kit from
// cards/pixi3d/<slug>.json (viewer section).
// ?finish=common|secret  ?seed=n  ?renderer=webgl|webgpu  ?spine=1 (local Spine data only)  ?capture=1  ?pose=rx,ry  ?relit=0
// ?mode=climb (a giant with viewer.climb): click plays the skeletal climb out of the window, click again replays;
// drag turns the card
import { Box, Container3D, DirectionalLight, Geometry3D, Material3D, Mesh3D, PlaneGeometry, View3D } from '@pixi/3d';
import { BloomEffect } from '@pixi/3d/extras';
import { Application, Assets, Texture } from 'pixi.js';
import { Particles } from './particles.js';
import { foilBit, windowClipBit } from './holo.js';
import { configure as configureFlyer, Motion } from './motion.js';
import { Facing, pitchLimit, yawLimit } from './facing.js';
import { xform } from './ik.js';
import { buildPlane, CAM_Z, CARD_W, configure as configureRig, makeField, makeSpace, PLANES, Skeleton, skin, VOLUME } from './rig.js';

const Q = new URLSearchParams(location.search);
const SLUG = location.hash.slice(1) || Q.get('card') || 'blue-eyes-white-dragon';
const CFG = `../../cards/pixi3d/${SLUG}.json`;
addEventListener('hashchange', () => location.reload());
const JOB = `../../cards/jobs/${SLUG}/`;
const DIR = `${JOB}layers/pixi3d/`;
const CAPTURE = Q.has('capture');
const MODE = Q.get('mode') || '';
// ?embed=1: inside the v3 viewer (an overlay frame): no bar, transparent ground, plays the summon at once,
// the parent posts 'replay'
const EMBED = Q.has('embed');
const D = .6;                                  // window recess depth (world units; card width = 2)
const DEG = Math.PI / 180;
// share of the painted colour the dragon shows unlit; the rest comes from the lights (keeps the printed tone)
const DRAGON_SELF = Number(new URLSearchParams(location.search).get('self')) || .1;

const eyeBit = {
  name: 'dragonEye',
  bindings: { material: { eye: 'vec4<f32>', eyeColor: 'vec4<f32>' } },
  gl: { fragment: { material: `{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }` } },
  gpu: { fragment: { material: `{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }` } },
};

function pixels(url) {
  return new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, img.width, img.height).data;
      ok({ w: img.width, h: img.height, d });
    };
    img.onerror = () => fail(new Error('load ' + url));
    img.src = url;
  });
}
const channel = (px, k) => { const o = new Uint8Array(px.w * px.h); for (let i = 0; i < o.length; i++) o[i] = px.d[i * 4 + k]; return o; };

// what a cut leaves behind: pieces smaller than 2% of the layer, cut off from the rest, go too
function dropScraps({ data, width: w, height: h }) {
  const id = new Int32Array(w * h), size = [0], stack = [];
  for (let s = 0; s < id.length; s++) {
    if (id[s] || data[s * 4 + 3] <= 8) continue;
    const k = size.length; size.push(0); id[s] = k; stack.push(s);
    while (stack.length) {
      const p = stack.pop(), x = p % w;
      size[k]++;
      for (const [q, ok] of [[p - 1, x > 0], [p + 1, x < w - 1], [p - w, p >= w], [p + w, p < id.length - w]])
        if (ok && !id[q] && data[q * 4 + 3] > 8) { id[q] = k; stack.push(q); }
    }
  }
  const min = size.reduce((a, b) => a + b, 0) * .02;
  for (let p = 0; p < id.length; p++) if (id[p] === 0 || size[id[p]] < min) data[p * 4 + 3] = 0;
}

async function main() {
  const stage = document.getElementById('stage');
  const meta = await fetch(DIR + 'layers.json').then(r => {
    if (!r.ok) throw new Error('缺少分层：python3 pipeline/pixi3d_layers.py');
    return r.json();
  });
  const cfg = await fetch(CFG).then(r => {
    if (!r.ok) throw new Error('缺少配置：cards/pixi3d/' + SLUG + '.json');
    return r.json();
  });
  const V = cfg.viewer;
  // climb: some planes weigh by their own field (viewer.climb.fields: plane → { default, keep | drop }, derived from
  // viewer.weights), so an arm can swing far out from under its shoulder pad without dragging the torso along
  const FIELDS = MODE === 'climb' && V.climb?.fields ? V.climb.fields : null;
  if (FIELDS) for (const p of V.planes) if (FIELDS[p.id]) p.field = p.id;
  configureRig(V);
  if (V.title) document.title = `${V.title} · PixiJS 3D`;
  document.querySelector('.bar a')?.setAttribute('href', `../#${SLUG}`);
  // ?window=0: the old art_rect cut (review only: what the card looked like before the window was detected)
  const OLDWIN = Q.get('window') === '0' && meta.window;
  if (OLDWIN) { delete meta.window; delete meta.bg_box; }
  const space = makeSpace(meta);
  const dpr = Number(Q.get('dpr')) || Math.min(2, devicePixelRatio || 1);
  const app = new Application();
  await app.init({
    preference: Q.get('renderer') || 'webgpu', resizeTo: stage, antialias: true,
    backgroundAlpha: 0, resolution: dpr, autoDensity: true, autoStart: !CAPTURE,
  });
  stage.appendChild(app.canvas);
  document.body.dataset.renderer = app.renderer.name;

  const bloom = new BloomEffect({ intensity: .7, radius: .55 });
  const view = new View3D({
    autoResize: true, shadowQuality: 'high', shadowFilter: 'pcf-high', passes: [bloom],
    environment: { skyColor: 0xdfe6ff, groundColor: 0x2c2638, intensity: .95 },
  });
  app.stage.addChild(view);
  const particles = new Particles(app.stage, dpr);
  const cam = view.camera;
  // a screen narrower than the scene keeps its width in view: below aspect FIT_AR (per card, viewer.fit_ar, or
  // viewer.climb.fit_ar for the climb; ?fitar= to tune) the vertical field of view opens up
  const FIT_AR = Number(Q.get('fitar')) || (MODE === 'climb' && V.climb ? V.climb.fit_ar : V.fit_ar) || .9;
  const fit = f => { const a = stage.clientWidth / Math.max(1, stage.clientHeight); return a >= FIT_AR ? f : 2 * Math.atan(Math.tan(f * DEG / 2) * FIT_AR / a) / DEG; };
  cam.fov = fit(28);
  cam.position.set(0, 0, CAM_Z);
  cam.lookAt({ x: 0, y: 0, z: 0 });
  const camTarget = { x: 0, y: 0, z: 0 };
  const LOW = { y: 1.1, back: -.5, look: .12, fov: 2 };
  const smoothstep = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

  const sun = new DirectionalLight({ color: 0xfff3e2, intensity: 2.7, castShadow: true, shadow: { bias: .002, normalBias: .02 } });
  sun.position.set(-2.6, 3.4, 6);
  sun.lookAt({ x: 0, y: 0, z: 0 });
  const rim = new DirectionalLight({ color: 0x9fb8ff, intensity: 1.3 });
  rim.position.set(5, 1.5, 1.2);
  rim.lookAt({ x: 0, y: 0, z: 0 });
  view.root.addChild(sun, rim);

  // stand (drag yaw in climb mode) → card (tilt: the climb lays it flat) → giantBox (the monster's planes; in the
  // climb it is turned upright on the flat card, so the body rises out of the window as out of a hole in the ground)
  const stand = new Container3D();
  view.root.addChild(stand);
  const card = new Container3D();
  stand.addChild(card);
  const giantBox = new Container3D(), yawBox = new Container3D();
  const tex = url => Assets.load(url);
  const finishOn = (Q.get('finish') || 'secret') === 'secret';

  // ---- card face (frame + text) with the art window cut out, recessed window box, background ----
  const [faceT, fxT, bgT, bgNT] = await Promise.all([OLDWIN ? 'face_artrect.png' : 'face.png', '../fx.png', meta.window ? 'bg.png' : '../background.png', 'bg_n.png'].map(f => tex(DIR + f)));
  const faceMat = new Material3D({ baseColorTexture: faceT, alphaMode: 'mask', roughness: .42, metallic: .35, extraBits: [foilBit] });
  faceMat.textures.foilMask = fxT;
  faceMat.data.foilMix = [1, 1, .35, space.H / CARD_W];
  const face = new Mesh3D({ geometry: new PlaneGeometry({ width: CARD_W, height: space.H, flipV: true }), material: faceMat, castShadow: false });
  card.addChild(face);

  const [aL, aT, aW, aH] = space.win, cx = aL + aW / 2, cy = aT - aH / 2;
  const [bL, bT, bW, bH] = space.bgRect;
  const wallMat = new Material3D({ baseColor: 0x2a2a36, roughness: .85, metallic: 0, extraBits: [windowClipBit] });
  const clippedExtra = [], standWalls = [];
  const wall = (w, h, pos, rot) => card.addChild(new Mesh3D({ geometry: new PlaneGeometry({ width: w, height: h }), material: wallMat, position: pos, rotation: rot, castShadow: false }));
  if (V.window_walls === 'background') {
    // walls continue the background's own edge pixels toward the card face, so a wall seen at an angle (low camera,
    // yaw) reads as the scene, not as a dark bar
    const wallBg = new Material3D({ baseColorTexture: bgT, roughness: .8, doubleSided: true, emissive: { texture: bgT, color: 0xffffff, strength: .5 }, extraBits: [windowClipBit] });
    const e = .015, B = aT - aH, R = aL + aW;
    const quad = (P, UV, n) => standWalls.push(card.addChild(new Mesh3D({ castShadow: false, material: wallBg, geometry: new Geometry3D({
      positions: Float32Array.from(P.flat()), normals: Float32Array.from([n, n, n, n].flat()), uvs: Float32Array.from(UV.flat()),
      indices: new Uint32Array([0, 1, 2, 0, 2, 3]) }) })));
    quad([[aL, aT, 0], [aL, aT, -D], [aL, B, -D], [aL, B, 0]], [[e, 0], [0, 0], [0, 1], [e, 1]], [1, 0, 0]);
    quad([[R, aT, 0], [R, B, 0], [R, B, -D], [R, aT, -D]], [[1 - e, 0], [1 - e, 1], [1, 1], [1, 0]], [-1, 0, 0]);
    quad([[aL, aT, 0], [R, aT, 0], [R, aT, -D], [aL, aT, -D]], [[0, e], [1, e], [1, 0], [0, 0]], [0, -1, 0]);
    quad([[aL, B, 0], [aL, B, -D], [R, B, -D], [R, B, 0]], [[0, 1 - e], [0, 1], [1, 1], [1, 1 - e]], [0, 1, 0]);
    clippedExtra.push(wallBg);
  } else {
    wall(D, aH, { x: aL, y: cy, z: -D / 2 }, { x: 0, y: Math.PI / 2, z: 0 });
    wall(D, aH, { x: aL + aW, y: cy, z: -D / 2 }, { x: 0, y: -Math.PI / 2, z: 0 });
    wall(aW, D, { x: cx, y: aT, z: -D / 2 }, { x: Math.PI / 2, y: 0, z: 0 });
    wall(aW, D, { x: cx, y: aT - aH, z: -D / 2 }, { x: -Math.PI / 2, y: 0, z: 0 });
  }
  const bgMat = new Material3D({ baseColorTexture: bgT, normalTexture: bgNT, roughness: .75, emissive: { texture: bgT, color: 0xffffff, strength: .5 }, extraBits: [foilBit, windowClipBit] });
  bgMat.data.foilMix = [.34, .33, .33, bH / bW];
  const bg = new Mesh3D({ geometry: new PlaneGeometry({ width: bW, height: bH, flipV: true }), material: bgMat, position: { x: bL + bW / 2, y: bT - bH / 2, z: -D }, castShadow: false });
  card.addChild(bg);
  standWalls.push(bg);
  card.addChild(yawBox);
  yawBox.addChild(giantBox);

  // ---- the dragon: skinned depth planes ----
  const ctx = { mean: Object.fromEntries(meta.planes.map(x => [x.id, x.depth_mean])) };
  ctx.volume = { ...VOLUME, ...V.volume, ...(Q.has('volume') ? { bulge: Number(Q.get('volume')), gain: Number(Q.get('volume')) ? 1.5 : 1 } : {}) };   // ?volume=0: review, flat parts
  for (const p of PLANES) if (p.src && ctx.mean[p.src] != null) ctx.mean[p.id] = ctx.mean[p.src];
  if (V.weights) ctx.field = makeField(V.weights, meta);      // weighted mesh (smooth joints) instead of cutouts
  if (V.weights && FIELDS) {
    ctx.fields = {};
    for (const [id, f] of Object.entries(FIELDS)) {
      const regions = V.weights.regions.filter(r => (f.keep ? f.keep.includes(r.bone) : true) && !(f.drop || []).includes(r.bone)).map(r => f.as?.[r.bone] ? { ...r, bone: f.as[r.bone] } : r);
      ctx.fields[id] = makeField({ ...V.weights, default: f.default ?? V.weights.default, default_blend: f.default_blend ?? V.weights.default_blend, regions }, meta);
    }
  }
  const layerOf = p => p.src ?? p.id;                          // a rigid piece is cut from its layer
  const has = id => meta.planes.some(x => x.id === layerOf(PLANES.find(p => p.id === id)));
  const skel = new Skeleton(space, ctx, has);
  const seed = Number(Q.get('seed')) || (Math.random() * 1e9) | 0;
  let motion;
  const CLIMB = MODE === 'climb' && V.motion === 'giant' && !!V.climb;
  if (CLIMB) {
    const [{ configure }, { Climb, configure: configureClimb }] = await Promise.all([import('./giant.js'), import('./climb.js')]);
    configure(V); configureClimb(V);
    motion = new Climb(skel, seed, space);
  } else if (V.motion === 'giant') {
    const { Giant, configure } = await import('./giant.js');
    configure(V);
    motion = new Giant(skel, seed);
  } else {
    configureFlyer(V);
    motion = new Motion(skel, seed);
  }
  const eyePlane = V.eye?.plane ?? 'neck', eyeColor = V.eye?.color ?? [1.6, .45, 1.8];
  const crossShadow = new Set(V.cross_shadow || []);
  const planes = [];
  const shadowMat = new Material3D({ alphaMode: 'mask', alpha: 0, doubleSided: true });
  for (const p of PLANES) {
    const L = layerOf(p), m = meta.planes.find(x => x.id === L);
    if (!m) continue;                  // this cache has the other plane set (rigid layers or rig segments)
    let [img, nrm, px, dp] = await Promise.all([tex(`${DIR}${L}.png`), tex(`${DIR}${L}_n.png`), pixels(`${DIR}${L}.png`), pixels(`${DIR}${L}_d.png`)]);
    // stray bits of another part painted into this layer (forearm spikes in the torso) are cut out, so they
    // cannot stay behind or stretch when that part swings far (viewer.erase: layer → bones whose weight regions go)
    const erase = V.erase?.[p.over || p.id];
    if (erase) {
      const [ox, oy] = meta.offset || [0, 0], [x0, y0] = m.box;
      const c = document.createElement('canvas'); c.width = px.w; c.height = px.h;
      const g = c.getContext('2d');
      g.putImageData(new ImageData(new Uint8ClampedArray(px.d), px.w, px.h), 0, 0);
      g.globalCompositeOperation = 'destination-out';
      for (const r of V.weights.regions) if (erase.includes(r.bone)) {
        g.beginPath();
        r.poly.forEach(([X, Y], i) => (i ? g.lineTo : g.moveTo).call(g, X + ox - x0, Y + oy - y0));
        g.closePath(); g.fill();
      }
      const cut = g.getImageData(0, 0, px.w, px.h);
      dropScraps(cut); g.putImageData(cut, 0, 0);
      px = { w: px.w, h: px.h, d: cut.data };
      img = Texture.from(c);
    }
    if (p.poly) {
      (ctx.whole ??= {})[L] ??= channel(px, 3);
      const [ox, oy] = meta.offset || [0, 0], [x0, y0] = m.box;
      const c = document.createElement('canvas'); c.width = px.w; c.height = px.h;
      const g = c.getContext('2d');
      g.putImageData(new ImageData(new Uint8ClampedArray(px.d), px.w, px.h), 0, 0);
      g.globalCompositeOperation = 'destination-in';
      g.beginPath();
      p.poly.forEach(([X, Y], i) => (i ? g.lineTo : g.moveTo).call(g, X + ox - x0, Y + oy - y0));
      g.closePath(); g.fill();
      px = { w: px.w, h: px.h, d: g.getImageData(0, 0, px.w, px.h).data };
      img = Texture.from(c);
    }
    const pl = buildPlane(p, m.box, channel(px, 3), channel(dp, 0), space, skel, ctx);
    const geometry = new Geometry3D({ positions: Float32Array.from(pl.rest), normals: Float32Array.from(pl.nrm), uvs: pl.uvs, indices: pl.indices, dynamic: true, quantizeNormals: false });
    const isNeck = p.id === eyePlane || p.over === eyePlane;   // an overlay on the eye plane glows too
    // 'blend' keeps the painted edges soft (premultiplied, no alpha-test stair-steps); blended surfaces cast no
    // shadow, so an invisible 'mask' twin on the same geometry casts it (the shadow pass ignores textures anyway)
    const mat = new Material3D({
      baseColorTexture: img, normalTexture: nrm, normalScale: .8, alphaMode: 'blend', doubleSided: true,
      roughness: p.rough, metallic: .1, emissive: { texture: img, color: 0xffffff, strength: DRAGON_SELF },
      extraBits: isNeck ? [foilBit, windowClipBit, eyeBit] : [foilBit, windowClipBit],
    });
    const caster = new Mesh3D({ geometry, material: shadowMat, castShadow: !p.over, receiveShadow: false });
    if (!p.over) giantBox.addChild(caster);
    mat.data.foilMix = [.34, .33, .33, 1];
    if (isNeck && meta.eye) {
      const [ex, ey, er] = meta.eye, [x0, y0, x1, y1] = m.box;
      mat.data.eye = [(ex - x0) / (x1 - x0), (ey - y0) / (y1 - y0), er / (x1 - x0), 0];
      mat.data.eyeColor = [...eyeColor, (y1 - y0) / (x1 - x0)];
    }
    const mesh = new Mesh3D({ geometry, material: mat, castShadow: false, receiveShadow: true });
    // blended meshes sort back to front by origin, and every plane's origin is the card's: with overlays the tie
    // must resolve in stack order (base, its overlay, next base …), so each plane's origin steps forward a hair
    if (V.summon_overlays) { mesh.position.z = planes.length * 5e-4; caster.position.z = mesh.position.z; }
    giantBox.addChild(mesh);
    planes.push({ p, pl, geometry, mat, mesh, caster });
  }
  // ---- the shaft under the flat card (climb): the window as a hole in the ground. The far wall carries the whole
  // background (sky at the lip, pillars further down), the side walls its edge columns; below one image height the
  // walls continue the bottom row into the dark (clipShade darkens everything below the card with depth)
  const shaft = [];
  if (CLIMB) {
    const DS = V.climb.shaft_depth ?? 3.8, R = aL + aW, Bt = aT - aH, Hw = aW, e = .012;
    const shaftMat = new Material3D({ baseColorTexture: bgT, roughness: .85, doubleSided: true, emissive: { texture: bgT, color: 0xffffff, strength: .5 }, extraBits: [windowClipBit] });
    const floorMat = new Material3D({ baseColor: 0x050508, roughness: 1, extraBits: [windowClipBit] });
    const quad = (P, UV, n, mat = shaftMat) => {
      const m = new Mesh3D({ castShadow: false, material: mat, visible: false, geometry: new Geometry3D({
        positions: Float32Array.from(P.flat()), normals: Float32Array.from([n, n, n, n].flat()), uvs: Float32Array.from(UV.flat()),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3]) }) });
      card.addChild(m); shaft.push(m);
    };
    const z1 = -Hw;
    quad([[aL, aT, 0], [R, aT, 0], [R, aT, z1], [aL, aT, z1]], [[0, 0], [1, 0], [1, 1], [0, 1]], [0, -1, 0]);              // far wall: the image
    quad([[aL, aT, z1], [R, aT, z1], [R, aT, -DS], [aL, aT, -DS]], [[0, 1 - e], [1, 1 - e], [1, 1], [0, 1]], [0, -1, 0]);
    quad([[aL, Bt, 0], [aL, aT, 0], [aL, aT, z1], [aL, Bt, z1]], [[0, 0], [e, 0], [e, 1], [0, 1]], [1, 0, 0]);               // left
    quad([[aL, Bt, z1], [aL, aT, z1], [aL, aT, -DS], [aL, Bt, -DS]], [[0, 1 - e], [e, 1 - e], [e, 1], [0, 1]], [1, 0, 0]);
    quad([[R, aT, 0], [R, Bt, 0], [R, Bt, z1], [R, aT, z1]], [[1 - e, 0], [1, 0], [1, 1], [1 - e, 1]], [-1, 0, 0]);         // right
    quad([[R, aT, z1], [R, Bt, z1], [R, Bt, -DS], [R, aT, -DS]], [[1 - e, 1 - e], [1, 1 - e], [1, 1], [1 - e, 1]], [-1, 0, 0]);
    quad([[aL, Bt, 0], [aL, Bt, -DS], [R, Bt, -DS], [R, Bt, 0]], [[0, 1 - e], [0, 1], [1, 1], [1, 1 - e]], [0, 1, 0]);    // near wall
    quad([[aL, Bt, -DS], [aL, aT, -DS], [R, aT, -DS], [R, Bt, -DS]], [[0, 0], [0, 1], [1, 1], [1, 0]], [0, 0, 1], floorMat);
    clippedExtra.push(shaftMat, floorMat);
    window.__shaftMat = shaftMat;
  }
  // the printed ring (viewer.print_ring): between the old art rect and the window the card shows the print, not the
  // outpainted body. layers/window/monster.png on the torso's surface, clipped to the ring; the body is clipped to the
  // art rect while at rest. Once he moves the ring fades and the one body takes over.
  let print = null;
  if (V.print_ring && meta.bg_box && meta.window && Q.get('print') !== '0') {   // ?print=0: review, the old ring
    try {
      const W = `${JOB}layers/window/`;
      const [img, px, td, tn] = await Promise.all([tex(W + 'monster.png'), pixels(W + 'monster.png'), pixels(`${DIR}torso_d.png`),
        new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `${DIR}torso_n.png`; })]);
      const [cw, ch] = meta.card, [ax, ay] = meta.art_rect, [ox, oy] = meta.offset || [0, 0], [l, t] = meta.bg_box;
      const box = [l - ax + ox, t - ay + oy, l - ax + ox + px.w, t - ay + oy + px.h];
      const tb = meta.planes.find(x => x.id === 'torso').box;
      const dep = new Uint8Array(px.w * px.h);        // the torso's own depth under the ring, so it sits on that surface
      for (let y = 0; y < px.h; y++) for (let x = 0; x < px.w; x++) {
        const u = Math.min(td.w - 1, Math.max(0, box[0] + x - tb[0])), v = Math.min(td.h - 1, Math.max(0, box[1] + y - tb[1]));
        dep[y * px.w + x] = td.d[(v * td.w + u) * 4];
      }
      // the torso's normal map under the ring (flat outside it), so the print is lit like the body it stands for
      const nc = document.createElement('canvas'); nc.width = px.w; nc.height = px.h;
      const ng = nc.getContext('2d'); ng.fillStyle = 'rgb(128,128,255)'; ng.fillRect(0, 0, px.w, px.h);
      ng.drawImage(tn, tb[0] - box[0], tb[1] - box[1]);
      const p = { id: 'print', over: 'torso', eps: 0, bones: [], rough: .4 };
      const pl = buildPlane(p, box, channel(px, 3), dep, space, skel, ctx);
      const geometry = new Geometry3D({ positions: Float32Array.from(pl.rest), normals: Float32Array.from(pl.nrm), uvs: pl.uvs, indices: pl.indices, dynamic: true, quantizeNormals: false });
      const mat = new Material3D({ baseColorTexture: img, normalTexture: Texture.from(nc), normalScale: .8, alphaMode: 'blend', doubleSided: true, roughness: .4, metallic: .1,
        emissive: { texture: img, color: 0xffffff, strength: DRAGON_SELF }, extraBits: [foilBit, windowClipBit] });
      mat.data.foilMix = [.34, .33, .33, 1]; mat.data.foil = 0;
      const mesh = new Mesh3D({ geometry, material: mat, castShadow: false, receiveShadow: true });
      mesh.position.z = (planes.length + 1) * 5e-4;
      giantBox.addChild(mesh);
      print = { p, pl, geometry, mat, mesh };
    } catch (e) { console.warn('print ring unavailable:', e.message); }
  }
  window.__verts = planes.reduce((n, x) => n + x.pl.count, 0);
  if (Q.has('nomonster')) for (const x of planes) x.mesh.visible = x.caster.visible = false;   // review: the empty window
  const ONLY = Q.get('only')?.split(',');                                                     // review: ?only=arm_l,torso
  const baseOf = p => layerOf(p.over ? PLANES.find(q => q.id === p.over) : p);
  const shown = x => !ONLY || ONLY.includes(baseOf(x.p));
  for (const x of planes) if (!shown(x)) x.mesh.visible = false;
  const eyeMats = planes.filter(x => x.p.id === eyePlane || x.p.over === eyePlane).map(x => x.mat);
  const clipped = [wallMat, bgMat, ...clippedExtra, ...planes.map(x => x.mat), ...(print ? [print.mat] : [])];
  const clipWin = [aL, aT, aL + aW, aT - aH];
  const [rL, rT, rW, rH] = space.artRect, clipArt = [rL, rT, rL + rW, rT - rH];
  let selfLit = DRAGON_SELF, ringS = 1, showMonster = true, behindOnly = 0;
  const updateClip = () => {
    // card rotation R = Rz·Ry·Rx (Euler XYZ); world → local is Rᵀ. Columns of R from the node's world matrix.
    const m = card.getGlobalTransform ? card.getGlobalTransform() : card.worldTransform;
    const e = m.elements ?? m.data ?? m;
    const r0 = [e[0], e[1], e[2], 0], r1 = [e[4], e[5], e[6], 0], r2 = [e[8], e[9], e[10], 0];   // local axes in world = rows of Rᵀ
    const c = cam.position, C = [r0[0] * c.x + r0[1] * c.y + r0[2] * c.z, r1[0] * c.x + r1[1] * c.y + r1[2] * c.z, r2[0] * c.x + r2[1] * c.y + r2[2] * c.z, 0];
    const shade = motion.shade ? [...motion.shade, 1] : [1, 0, 1, 0];
    for (const mt of clipped) { mt.data.clipR0 = r0; mt.data.clipR1 = r1; mt.data.clipR2 = r2; mt.data.clipCam = C; mt.data.clipWin = clipWin; mt.data.clipArt = clipArt; mt.data.clipShade = shade; }
    // ring: at rest the body is cut at the art rect and the print fills the ring; moving, the print fades over the body
    const rest = print && ringS > .999 ? 1 : 0;
    for (const x of planes) x.mat.data.clipFade = [0, rest, behindOnly, 0];
    if (print) {
      print.mat.data.clipFade = [0, 2, behindOnly, 0];
      print.mat.data.baseColor = [1, 1, 1, ringS];
      if (print.mat.emissive) print.mat.emissive.strength = DRAGON_SELF * ringS;
      print.mesh.visible = showMonster && ringS > .002;
    }
  };

  const setFinish = on => {
    faceMat.data.foil = on ? .75 : 0; bgMat.data.foil = on ? .55 : 0;
    for (const x of planes) x.mat.data.foil = 0;          // the dragon itself stays clean (foil on frame + art only)
    document.querySelectorAll('[data-finish]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.finish === 'secret') === on)));
  };
  setFinish(finishOn);
  document.querySelectorAll('[data-finish]').forEach(b => b.addEventListener('click', () => setFinish(b.dataset.finish === 'secret')));

  // ---- optional Spine driver (local only, never shipped) ----
  if (Q.get('spine') === '1') {
    try {
      const { createSpineDriver } = await import(new URL('../src/spine-driver.js', import.meta.url).href);
      motion.spine = await createSpineDriver(JOB, SLUG, space, motion);
      document.body.dataset.spine = '1';
    } catch (e) { console.warn('Spine unavailable, own skeleton only:', e.message); document.body.dataset.spine = 'missing'; }
  }

  // ---- input: tilt follows the pointer, hover/click bursts out ----
  const rot = { x: 0, y: 0, tx: 0, ty: 0 };
  const pose = Q.get('pose')?.split(',').map(Number);
  let lastInput = -1e9;
  // climb mode: drag turns the card (it stays where it is left for a while), a click without a drag plays / replays
  const drag = { on: false, x: 0, y: 0, moved: 0 };
  // how far the view may turn right now (facing.js), and the character's own turn toward the camera
  const facing = new Facing();
  const phaseOf = () => CLIMB ? { rest: 'card', climb: 'action', out: 'stand' }[motion.phase]
    : motion.plan?.name === 'summon' || motion.plan?.name === 'recall' ? 'action' : motion.mode === 'out' ? 'stand' : 'card';
  const limitView = () => {
    const ph = phaseOf(), y = yawLimit(ph), p = pitchLimit(ph, motion.tilt > .1);
    rot.ty = Math.max(-y, Math.min(y, rot.ty)); rot.tx = Math.max(-p, Math.min(p, rot.tx));
  };
  stage.addEventListener('pointerdown', e => {
    if (!CLIMB) return;
    drag.on = true; drag.x = e.clientX; drag.y = e.clientY; drag.moved = 0;
    stage.setPointerCapture?.(e.pointerId);
  });
  stage.addEventListener('pointerup', () => { drag.on = false; });
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const u = (e.clientX - r.left) / r.width * 2 - 1, v = (e.clientY - r.top) / r.height * 2 - 1;
    if (CLIMB) {
      if (!drag.on) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
      rot.ty += dx * .25; rot.tx += dy * .2; limitView();
      lastInput = performance.now() + 4000;
      return;
    }
    rot.ty = u * 24; rot.tx = v * 16; lastInput = performance.now();
    motion.pointer = [u, v];
  });
  stage.addEventListener('pointerleave', () => { motion.pointer = null; });
  stage.addEventListener('click', () => { if (!(CLIMB && drag.moved > 6)) motion.poke(); });

  const prof = window.__prof = { ms: 0, verts: 0 };
  const frame = (dt, now) => {
    const t0 = performance.now();
    if (!pose && !CAPTURE && now - lastInput > 2500) {
      const a = (motion.camK != null ? 1 - .55 * motion.camK : 1) * (CLIMB ? .5 : 1);     // a planar giant is kept nearly face-on
      rot.tx = Math.sin(now / 1500) * 8 * a; rot.ty = Math.sin(now / 2100) * 18 * a;
    }
    if (!pose) limitView();
    const k = 1 - Math.exp(-dt * 7);
    rot.x += (rot.tx - rot.x) * k; rot.y += (rot.ty - rot.y) * k;
    const ph = phaseOf();
    if (CLIMB) {
      // climb: the card tilts back flat (motion.tilt), the drag turns the whole table about the vertical. The giant's
      // frame stands on the card at motion.box.foot (card y), upright in the world whatever the card's tilt, and turns
      // about his own vertical toward the camera (before he is in the hole: the identity, he is the print)
      motion.yaw = facing.step(dt, rot.y, ph, motion.shaft ? 1 : 0, motion.faceOn || 0) * DEG;
      stand.rotation.set(0, rot.y * DEG, 0);
      card.rotation.set(-(motion.tilt || 0) + rot.x * DEG, 0, 0);
      motion.lean = (motion.tilt || 0) - rot.x * DEG;
    } else {
      const out = smoothstep((motion.P[2] - .08) / .35);
      const yaw = facing.step(dt, rot.y, ph, out, motion.faceOn || 0) * DEG, [px, , pz] = motion.P;
      card.rotation.set(rot.x * DEG, rot.y * DEG, 0);
      yawBox.position.set(px, 0, pz); yawBox.rotation.set(0, yaw, 0); giantBox.position.set(-px, 0, -pz);
    }
    motion.spine?.update(dt);
    motion.step(dt);
    // turning himself round he leans into it a little, in the plane
    if (ph === 'stand') skel.byId.root.rz += Math.max(-.03, Math.min(.03, facing.v * -.0006));
    skel.update();
    if (CLIMB) {
      const bx = motion.box;
      yawBox.position.set(0, bx.foot, 0); yawBox.rotation.set(bx.rx, 0, 0);
      giantBox.rotation.set(0, bx.yaw, 0); giantBox.position.set(-bx.z0 * Math.sin(bx.yaw), -bx.depth, -bx.z0 * Math.cos(bx.yaw));
      for (const m of standWalls) m.visible = !motion.shaft;
      for (const m of shaft) m.visible = !!motion.shaft;
      if (window.__shaftMat) window.__shaftMat.emissive.strength = .5 + (motion.flashOut ?? 0) * 2.2;
    }
    for (const x of print && print.mesh.visible ? [...planes, print] : planes) {
      skin(x.pl, x.geometry.positions, x.geometry.normals);
      x.geometry.attributes.aPosition.buffer.update();
      x.geometry.attributes.aNormal.buffer.update();
    }
    const ringT = motion.ringK ?? (motion.mode === 'in' && !motion.plan ? 1 : 0);
    ringS = motion.ringK != null ? ringT : ringS + (ringT - ringS) * Math.min(1, dt * 6);
    prof.ms += (performance.now() - t0 - prof.ms) * .05;
    for (const m of eyeMats) {
      const eye = m.data.eye;
      if (eye) m.data.eye = [eye[0], eye[1], eye[2], .4 + motion.glow * 3.2];
    }
    // while the wings cross the card plane, a tip a hair behind the face would shadow the face through the depth
    // bias (a dark wedge on the frame); the wing casters sit out the crossing
    const crossing = motion.P[2] > .03 && motion.P[2] < .45;
    for (const x of planes) if (crossShadow.has(x.p.id)) x.caster.castShadow = !crossing;
    // summon: the art window flares once as the dragon leaves it
    // summoned-look overlays fade in while the body leaves the card plane (the print in the card, one painting in front of it)
    for (const x of planes) if (x.p.fade === 'out') {
      if (Q.get('relit') === '0') { x.mesh.visible = false; continue; }   // review: the unrelit paint
      const [a, b] = V.summon_fade || [.15, .55], u = Math.max(0, Math.min(1, (motion.P[2] - a) / (b - a)));
      const k = motion.fadeK ?? u * u * (3 - 2 * u);
      x.mat.data.baseColor = [1, 1, 1, k];
      if (x.mat.emissive) x.mat.emissive.strength = selfLit * k;
      x.mesh.visible = showMonster && shown(x) && k > .002;
    }
    const flash = motion.flashOut ?? motion.flash;
    if (bgMat.emissive) bgMat.emissive.strength = .5 + flash * 1.4;
    bloom.intensity = .7 + flash * .5;
    if (motion.view) {
      // climb: orbit camera around a card-local target (pitch down, distance); impacts kick the field of view
      const v = motion.view, tw = toWorld(v.target), p = v.pitch * DEG;
      camTarget.x = tw[0]; camTarget.y = tw[1]; camTarget.z = tw[2];
      cam.position.set(tw[0] + motion.shake.x * .03, tw[1] + v.dist * Math.sin(p) + motion.shake.y * .03, tw[2] + v.dist * Math.cos(p));
      cam.lookAt(camTarget);
      cam.fov = fit(v.fov - 2.2 * (motion.fovKick || 0));
      card.position.set(0, 0, -.02 * motion.jolt);
    } else if (motion.camK == null) { cam.position.set(motion.shake.x * .03, motion.shake.y * .03, CAM_Z); cam.fov = fit(28); }
    else {
      // giant: the camera sinks and looks up while he is out (low angle); impacts kick the field of view
      const k = smoothstep(motion.camK);
      cam.position.set(motion.shake.x * .03, motion.shake.y * .03 - LOW.y * k, CAM_Z - LOW.back * k);
      camTarget.y = LOW.look * k; camTarget.x = 0; camTarget.z = 0;
      cam.lookAt(camTarget);
      cam.fov = fit(28 + LOW.fov * k - 2.2 * motion.fovKick);
      card.position.y = -.025 * motion.jolt;
    }
    updateClip();
    // the shadow map's box: the fitted default reads the rest geometry, so a body that has climbed or flown out of it
    // lost its shadow along a straight line across the chest
    {
      const lo = [-1.1, -1.5, -.2], hi = [1.1, 1.5, .2];
      for (const b of skel.bones) {
        const w = toWorld(xform(b.world, b.pivot), giantBox);
        for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], w[i] - .55); hi[i] = Math.max(hi[i], w[i] + .55); }
      }
      sun.shadow.bounds = new Box({ x: lo[0], y: lo[1], z: lo[2] }, { x: hi[0], y: hi[1], z: hi[2] });
    }
    if (motion.events?.length) for (const ev of motion.events.splice(0)) spawnImpact(ev);
    particles.update(dt, toScreen);
    // the sun drifts a little so the scales keep catching light even when the card is still
    const st = motion.t;
    sun.position.set(-2.6 + Math.sin(st * .23) * 1.2, 3.4 + Math.cos(st * .17) * .6, 6);
    sun.lookAt({ x: 0, y: 0, z: 0 });
  };
  if (pose) { rot.x = rot.tx = pose[0]; rot.y = rot.ty = pose[1]; }

  // ---- world ↔ screen, for particles and review close-ups ----
  // card-local point of an art-px position carried by a bone (bone null: on the card face)
  function cardLocal(id, X, Y) {
    if (!id) return [space.x(X), space.y(Y), .01];
    const b = skel.byId[id], z = b.pivot[2], k = (CAM_Z - z) / CAM_Z, M = b.world;
    const p = [space.x(X) * k, space.y(Y) * k, z];
    return [0, 1, 2].map(i => M.r[i * 3] * p[0] + M.r[i * 3 + 1] * p[1] + M.r[i * 3 + 2] * p[2] + M.t[i]);
  }
  function toWorld(q, node = card) {
    const g = node.getGlobalTransform ? node.getGlobalTransform() : node.worldTransform;
    const e = g.elements ?? g.data ?? g;
    return [0, 1, 2].map(i => e[i] * q[0] + e[4 + i] * q[1] + e[8 + i] * q[2] + e[12 + i]);
  }
  // perspective projection of a world point with the camera's current look-at frame (CSS px)
  function toScreen(w) {
    const r = stage.getBoundingClientRect(), c = cam.position, t = camTarget;
    let f = [t.x - c.x, t.y - c.y, t.z - c.z];
    const fl = Math.hypot(...f); f = f.map(v => v / fl);
    let rt = [f[1] * 0 - f[2] * 1, f[2] * 0 - f[0] * 0, f[0] * 1 - f[1] * 0];     // f × up(0,1,0)
    const rl = Math.hypot(...rt); rt = rt.map(v => v / rl);
    const up = [rt[1] * f[2] - rt[2] * f[1], rt[2] * f[0] - rt[0] * f[2], rt[0] * f[1] - rt[1] * f[0]];
    const d = [w[0] - c.x, w[1] - c.y, w[2] - c.z];
    const x = d[0] * rt[0] + d[1] * rt[1] + d[2] * rt[2], y = d[0] * up[0] + d[1] * up[1] + d[2] * up[2], z = d[0] * f[0] + d[1] * f[1] + d[2] * f[2];
    const tf = Math.tan(cam.fov * DEG / 2);
    return [r.width / 2 + x / (z * tf * r.width / r.height) * r.width / 2, r.height / 2 - y / (z * tf) * r.height / 2];
  }
  // impacts: dust rises where he stands, light bursts where a fist lands (kept sparse)
  function spawnImpact(ev) {
    const G = V.giant || {}, pts = ev.at === 'feet' ? (G.feet || []).map(p => ['root', ...p])
      : ev.at === 'window' ? (G.window || []).map(p => [null, ...p])
      : ev.at === 'rim' ? (V.climb?.rim || []).map(p => [null, ...p])
      : Array.isArray(ev.at) ? [[null, ...ev.at]]
      : G.points?.[ev.at] ? [[ev.at, ...G.points[ev.at]]] : [];
    if (ev.card) pts.push(['card']);
    for (const [id, X, Y] of pts) {
      const w = id === 'card' ? toWorld(ev.card, card) : toWorld(cardLocal(id, X, Y), id ? giantBox : card);
      if (ev.dust) particles.burst('dust', w, Math.round(ev.dust / pts.length), ev.s || .5);
      if (ev.spark) particles.burst('spark', w, Math.round(ev.spark / pts.length), ev.s || .5);
    }
  }

  if (CAPTURE) {
    window.cap = {
      motion, rot,
      step(dt, n = 1) { for (let i = 0; i < n; i++) frame(dt, 0); app.render(); },
      setRot(x, y) { rot.tx = x; rot.ty = y; limitView(); rot.x = rot.tx; rot.y = rot.ty; },
      facing,
      poke: () => motion.poke(), trigger: (n, A) => motion.trigger(n, A, 1),
      auto(on) { motion.auto = on; },
      pose(p) { motion.pose = p; },          // review: hold cutout joints at fixed angles (rad), null to release
      // screen position (CSS px) of an art-px point carried by a bone, for review close-ups
      screen(id, X, Y) {
        const q = cardLocal(id, X, Y);
        return [...toScreen(toWorld(q, giantBox)), q[2]];
      },
      config: () => V,
      // review: how far a plane's mesh is bent out of shape right now, over its painted triangles: the least and most
      // any of them is scaled along some direction (1 = rigid; min <= 0 = folded over), and where (art px)
      strain(id) {
        const o = { min: 9, max: 0, bad: 0, n: 0 };
        for (const x of planes) if (!x.p.over && layerOf(x.p) === id) {
          const { rest: R, indices: I, uvs, paint } = x.pl, P = x.geometry.positions;
          const box = meta.planes.find(q => q.id === id).box, [ox, oy] = meta.offset || [0, 0];
          const e = (A, i, j, k) => A[i * 3 + k] - A[j * 3 + k];
          for (let t = 0; t < I.length; t += 3) {
            const [a, b, c] = [I[t], I[t + 1], I[t + 2]];
            if (!(paint[a] || paint[b] || paint[c])) continue;
            // F: rest triangle → posed triangle (2×2); its singular values are the scales along two directions
            const r = [e(R, b, a, 0), e(R, c, a, 0), e(R, b, a, 1), e(R, c, a, 1)], q = [e(P, b, a, 0), e(P, c, a, 0), e(P, b, a, 1), e(P, c, a, 1)];
            const D = r[0] * r[3] - r[1] * r[2];
            const F = [(q[0] * r[3] - q[1] * r[2]) / D, (q[1] * r[0] - q[0] * r[1]) / D, (q[2] * r[3] - q[3] * r[2]) / D, (q[3] * r[0] - q[2] * r[1]) / D];
            const det = F[0] * F[3] - F[1] * F[2], S = F.reduce((s, v) => s + v * v, 0), w = Math.sqrt(Math.max(0, S * S / 4 - det * det));
            const hi = Math.sqrt(S / 2 + w), lo = det / hi;
            const at = () => [Math.round(box[0] - ox + uvs[a * 2] * (box[2] - box[0])), Math.round(box[1] - oy + uvs[a * 2 + 1] * (box[3] - box[1]))];
            o.n++; if (lo < .6 || hi > 1.6) o.bad++;
            if (lo < o.min) { o.min = lo; o.minAt = at(); }
            if (hi > o.max) { o.max = hi; o.maxAt = at(); }
          }
        }
        return o;
      },
      // review: the character's painted colours, unlit (what the print says), against the lit frame
      paint(on) {
        for (const l of [sun, rim]) { l.__i ??= l.intensity; l.intensity = on ? 0 : l.__i; }
        view.environment.intensity = on ? 0 : .95;
        selfLit = on ? 1 : DRAGON_SELF;
        for (const x of planes) if (x.p.fade !== 'out') x.mat.emissive.strength = selfLit;
      },
      // review: hide / show the monster (the ring check renders the same instant with the background only)
      behind(on) { behindOnly = on ? 1 : 0; },
      monster(on) { showMonster = on; for (const x of planes) if (x.p.fade !== 'out') x.mesh.visible = on; },   // shadows stay: the comparison is about the body itself
      // screen boxes (CSS px) of the window and the old art rect on the card face
      windowScreen() {
        const box = ([l, t, r, b]) => [[l, t], [r, t], [r, b], [l, b]].map(([x, y]) => toScreen(toWorld([x, y, 0])));
        return { window: box(clipWin), art: box(clipArt) };
      },
    };
    frame(0, 0); app.render();
    window.captureReady = true;
  } else {
    app.ticker.add(t => frame(Math.min(t.deltaMS, 50) / 1000, performance.now()));
  }
  if (EMBED) {
    // replay: the climb starts over; a flyer / giant already out is called back in first, then summoned again
    let again = 0;
    const replay = () => {
      clearTimeout(again); rot.tx = rot.ty = 0; lastInput = performance.now();
      if (CLIMB) return motion.start();
      if (motion.mode === 'out') { motion.toggle(); again = setTimeout(() => { if (motion.mode !== 'out') motion.toggle(); }, 1800); }
      else motion.toggle();
    };
    addEventListener('message', e => { if (e.origin === location.origin && e.data?.hcf === 'replay') replay(); });
    setTimeout(replay, 450);
    parent.postMessage({ hcf: 's3d', state: 'ready', renderer: app.renderer.name }, location.origin);
  }
  // fps probe for perf runs
  window.__fps = { frames: 0, t0: performance.now() };
  app.ticker.add(() => { window.__fps.frames++; });
}

main().catch(e => {
  console.error(e); document.getElementById('err').textContent = e.message; window.captureError = e.message;
  if (EMBED) parent.postMessage({ hcf: 's3d', state: 'error', message: e.message }, location.origin);
});
