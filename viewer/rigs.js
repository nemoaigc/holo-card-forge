import { loadSkeleton } from './skeleton.js';

// Movable-part rigs: per-card motion presets + loading of the part layers produced by pipeline/parts.py.
//
// Each part is warped around a pivot (its joint) in the art window, in isotropic pixel space:
//   src = pivot + A⁻¹ · R(−θ(d)) · (x − pivot − T),   θ(d) = θ0 + θtip·smoothstep(0, 1, |x − pivot| / len)
// so the tip can lag the root (a wing bends instead of swinging like a plank). The warp fades out near the
// art-window edges the part is cut by (`pin`), otherwise the straight cut line would travel into the window.
//
// Motion fields (angles in degrees, clockwise on screen positive; lengths in art-window widths):
//   pivot [u, v]       joint in art-window UV (v down)
//   rot, tip           root / extra tip rotation amplitude;   rot0 = static offset
//   lag                tip phase lag in radians
//   len                distance from the pivot at which `tip` is fully applied
//   scale [sx, sy]     amplitude of scale along `axis` / perpendicular to it (foreshortening of a flap)
//   axis               direction of sx in degrees (0 = +x)
//   move [dx, dy]      translation amplitude (UV)
//   hz, phase          frequency and phase (cycles)
//   wave               'sin' | 'flap' (quick downstroke, slow recovery) | 'sway' (sin + half-speed drift)
//   pin                edge fade width (UV, default .12); edges come from the part's own alpha
// Cards without an entry here (or without card.parts) render exactly as before.

const WING = { wave: 'flap', hz: .42, lag: .9, pin: .14 };

export const RIGS = {
  'blue-eyes-white-dragon': {                       // wing beat; both wings are cut by the window, so the tips bend
    skeleton: 'layers/parts/skeleton.json',         // skinned-mesh wings (viewer/skeleton.js); ?skel=0 = rigid parts
    wing_l: { ...WING, pivot: [.43, .47], rot: -7, tip: -6, len: .55, scale: [-.05, 0], axis: -130, move: [0, -.006] },
    wing_r: { ...WING, pivot: [.62, .43], rot: 7, tip: 6, len: .45, scale: [-.05, 0], axis: -40, move: [0, -.006] },
  },
  'red-eyes-black-dragon': {                        // wing beat + tail lash on its own slower rhythm
    wing_l: { ...WING, hz: .5, pivot: [.29, .33], rot: -7, tip: -5, len: .35, scale: [-.05, 0], axis: -140 },
    wing_r: { ...WING, hz: .5, pivot: [.6, .34], rot: 7, tip: 5, len: .4, scale: [-.05, 0], axis: -30 },
    tail: { wave: 'sway', hz: .32, phase: .2, pivot: [.6, .56], rot: 3, tip: 6, lag: 1.2, len: .35, pins: [0, 0, 1, 1], pin: .08 },
  },
  // The staff is rigid: no edge pin. It rotates about the grip, so its cut end slides along the window edge.
  'dark-magician': {
    staff: { wave: 'sway', hz: .3, pivot: [.4, .8], rot: 4.5, rot0: -.5, move: [.004, -.003], pins: [0, 0, 0, 0] },
  },
  'summoned-skull': {                               // slow menacing head tilt with a little lean
    head: { wave: 'sway', hz: .22, pivot: [.52, .4], rot: 3.2, move: [.006, .002], scale: [.015, .015], pins: [0, 1, 0, 0], pin: .05 },
  },
  'dark-magician-girl': {                           // hair streaming in the wind, staff bobbing
    hair: { wave: 'sway', hz: .45, pivot: [.6, .5], rot: 4, tip: 6, lag: 1.4, len: .35, pins: [0, 0, 0, 0] },
    staff: { wave: 'sin', hz: .35, phase: .3, pivot: [.13, 1.02], rot: 4, move: [0, -.004], pins: [0, 0, 0, 0] },
  },
  'exodia-the-forbidden-one': {                     // the sealed god leans in and glares (the face is all that is free)
    head: { wave: 'sway', hz: .25, pivot: [.5, .64], rot: 1.6, scale: [.035, .035], move: [0, -.008], pins: [0, 0, 0, 0] },
  },
};

const DEG = Math.PI/180;
const MAX_PARTS = 4;
const SKELETON_OFF = new URLSearchParams(location.search).get('skel') === '0';

function wave(kind, p) {
  if (kind === 'flap') return Math.sin(p + .55*Math.sin(p));          // fast downstroke, slow upstroke
  if (kind === 'sway') return .75*Math.sin(p) + .25*Math.sin(p*.5 + 1.3);
  return Math.sin(p);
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

// Which window edges (l, t, r, b) the part is cut by.
function cutEdges(img, bb, aw, ah) {
  const n = 128, c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, n, n);
  const d = x.getImageData(0, 0, n, n).data;
  const a = (i, j) => d[(j*n + i)*4 + 3] > 128 ? 1 : 0;
  let l = 0, t = 0, r = 0, b = 0;
  for (let k = 0; k < n; k++) { l += a(0, k); r += a(n - 1, k); t += a(k, 0); b += a(k, n - 1); }
  const hit = v => v > 2 ? 1 : 0;
  return [hit(l), hit(t), hit(r), hit(b)];
}

// Pack the parts' bounding boxes into two atlases with identical layout: colour (RGBA) and front mask (core).
function pack(items, imgs, cores) {
  const G = 4, LIMIT = 4096;
  let x = G, y = G, rowH = 0, W = 0;
  const places = items.map(it => {
    const [x0, y0, x1, y1] = it.bbox, w = x1 - x0, h = y1 - y0;
    if (x + w + G > LIMIT) { x = G; y += rowH + G; rowH = 0; }
    const p = { x, y, w, h };
    x += w + G; rowH = Math.max(rowH, h); W = Math.max(W, x);
    return p;
  });
  const H = y + rowH + G;
  const s = Math.min(1, LIMIT/Math.max(W, H));
  const make = () => { const c = document.createElement('canvas'); c.width = Math.ceil(W*s); c.height = Math.ceil(H*s); return c; };
  const color = make(), core = make();
  const cx = color.getContext('2d'), kx = core.getContext('2d');
  items.forEach((it, i) => {
    const [x0, y0] = it.bbox, p = places[i];
    cx.drawImage(imgs[i], x0, y0, p.w, p.h, p.x*s, p.y*s, p.w*s, p.h*s);
    kx.drawImage(cores[i], x0, y0, p.w, p.h, p.x*s, p.y*s, p.w*s, p.h*s);
  });
  const rects = places.map(p => [(p.x*s + .5)/color.width, (p.y*s + .5)/color.height,
    ((p.x + p.w)*s - .5)/color.width, ((p.y + p.h)*s - .5)/color.height]);
  return { color, core, rects };
}

// Returns null when the card has no usable rig; otherwise { body, color, core, cores, parts, uniforms(t, anim), skel }.
// skel (skeleton.json) is set for cards whose rig has a `skeleton` entry; holo.js then skins the parts as meshes.
// Art-sized part images on the detected window's canvas (card.artShift, viewer/window2d.js).
function padTo(img, sh) {
  const c = document.createElement('canvas');
  c.width = sh.ww; c.height = sh.wh;
  c.getContext('2d').drawImage(img, sh.ox, sh.oy);
  c.naturalWidth = sh.ww; c.naturalHeight = sh.wh;
  return c;
}

// Motion presets are in art-window UV of the old art_rect; map them to the window's UV.
function shiftMotion(m, sh) {
  const out = {};
  for (const [id, v] of Object.entries(m)) {
    if (typeof v !== 'object' || !v.pivot) { out[id] = v; continue; }
    out[id] = { ...v,
      pivot: [(v.pivot[0]*sh.aw + sh.ox)/sh.ww, (v.pivot[1]*sh.ah + sh.oy)/sh.wh],
      move: v.move && [v.move[0]*sh.aw/sh.ww, v.move[1]*sh.ah/sh.wh],
      len: v.len && v.len*sh.aw/sh.ww };
  }
  return out;
}

export async function loadRig(slug, base, card) {
  const sh = card.artShift;
  const motion = sh && RIGS[slug] ? shiftMotion(RIGS[slug], sh) : RIGS[slug], P = card.parts;
  if (!motion || !P || !P.body || !Array.isArray(P.items)) return null;
  const items = P.items.filter(it => motion[it.id]).slice(0, MAX_PARTS);
  if (!items.length) return null;
  const [, , aw, ah] = card.art_rect;
  const load = sh ? url => loadImage(url).then(img => padTo(img, sh)) : loadImage;
  const [body, imgs, cores] = await Promise.all([
    load(base + P.body),
    Promise.all(items.map(it => load(base + it.image))),
    Promise.all(items.map(it => load(base + it.core))),
  ]);
  const atlas = pack(items, imgs, cores);
  const parts = items.map((it, i) => {
    const m = motion[it.id];
    const [x0, y0, x1, y1] = it.bbox;
    return {
      id: it.id, m, rect: atlas.rects[i],
      bbox: [x0/aw, y0/ah, x1/aw, y1/ah],
      pin: m.pins ?? cutEdges(imgs[i], it.bbox, aw, ah),
      bboxPx: [x0, y0, x1, y1],
    };
  });
  const skel = motion.skeleton && !SKELETON_OFF
    ? await loadSkeleton(base + motion.skeleton).catch(err => { console.warn('skeleton disabled:', err); return null; })
    : null;
  let bodyTex = body;
  if (skel && skel.static) {                        // part pixels outside the meshes stay on the body
    const still = await loadImage(base + skel.static).catch(() => null);
    if (still) {
      bodyTex = document.createElement('canvas');
      bodyTex.width = body.naturalWidth; bodyTex.height = body.naturalHeight;
      const x = bodyTex.getContext('2d');
      x.drawImage(body, 0, 0); x.drawImage(still, 0, 0);
    }
  }
  const asp = ah/aw;

  // Per-frame uniform values (flat arrays of vec4 per part).
  function uniforms(t, anim) {
    const A = [], B = [], C = [], D = [], R = [], E = [];
    for (const p of parts) {
      const m = p.m, ph = 2*Math.PI*((m.hz ?? .5)*t + (m.phase ?? 0));
      const k = anim ? wave(m.wave, ph) : 0;
      const kt = anim ? wave(m.wave, ph - (m.lag ?? 0)) : 0;
      const th0 = ((m.rot0 ?? 0) + (m.rot ?? 0)*k)*DEG, th1 = (m.tip ?? 0)*kt*DEG;
      const [sa, sb] = m.scale ?? [0, 0];
      const sx = 1 + sa*k, sy = 1 + sb*k;
      // A = Raxis · diag(sx, sy) · Raxis⁻¹ ;  A⁻¹ = Raxis · diag(1/sx, 1/sy) · Raxis⁻¹
      const ax = (m.axis ?? 0)*DEG, c = Math.cos(ax), s = Math.sin(ax), ix = 1/sx, iy = 1/sy;
      const a00 = c*c*ix + s*s*iy, a01 = c*s*(ix - iy), a11 = s*s*ix + c*c*iy;
      const [dx, dy] = m.move ?? [0, 0];
      A.push(a00, a01, a01, a11);
      B.push(m.pivot[0], m.pivot[1], dx*k, dy*k);
      C.push(th0, th1, m.len ?? .5, m.pin ?? .12);
      D.push(...p.pin);
      R.push(...p.rect);
      E.push(...p.bbox);
    }
    return { count: parts.length, asp, A, B, C, D, R, E };
  }
  return { body: bodyTex, color: atlas.color, core: atlas.core, cores, parts, uniforms, skel };
}
