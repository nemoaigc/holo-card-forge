// Multi-plane rig: one skeleton in card-local 3D space, depth planes skinned to it on the CPU.
//
// Space: world units, card centred at the origin, width 2, y up, +z toward the viewer, card face at z = 0.
// Bones turn about the part planes' normal only (rz), plus a translation. Leaning (rx) and turning (ry) are accepted
// from any behaviour but never tilt a plane: flatten() draws them in the plane (see there).
// Planes are relief grids (z from depth.png) that only cover opaque cells, so the shadow pass, which does not
// read textures, still casts the silhouette instead of a rectangle.

// Bones and the plane stack come from the card's config (cards/pixi3d/<slug>.json → viewer.bones / viewer.planes):
//
// bones: [id, parent, head px, tail px] hinges in art-window pixels (the full character extends past the window).
// Parents come first.
//
// planes, back to front. Planes whose layers exist in layers.json are used (rigid layers or rig segments from
// pipeline/rig_parts.py: rigid segments with overlap caps).
// join: near `at` the plane's surface follows the base plane's (`to`, default torso: same depth + relief, `off` in
// front/behind), easing to its own depth over `reach` art px, so planes don't slide apart (parallax) at a joint when
// the body turns.
// parent (rigid segments): the surface is the parent's surface + eps (behind it at the joint, so the parent hides the
// cap) + lift easing in with distance from the segment's pivot. Every segment rides one bone, unweighted: a cutout
// rig, no mesh deformation.
// root / rootZ / reach: the plane slopes from rootZ at `root` to z (wings stay attached seen from the side).
// segments: [{ bone, poly }] back to front: the layer is cut into rigid pieces, each on one bone (a hand, a forearm).
// Nothing in a piece can fold or stretch. Neighbours overlap around the joint (the polygons, art px, both cover it), so
// a bend shows no gap; at rest the overlap is the same paint twice. Pieces are named "<id>:<bone>", src = the layer.
// over / eps / fade: an overlay on another plane's surface; main.js sets its opacity (fade: 'out' = the body leaving the card).
export let BONES = [];
export let PLANES = [];
let PLANE = {};

export function configure(viewer) {
  BONES = viewer.bones;
  const planes = viewer.planes.flatMap(({ segments, ...p }) => segments
    ? segments.map(g => ({ ...p, id: `${p.id}:${g.bone}`, src: p.id, bones: [g.bone], poly: g.poly })) : [p]);
  // summon_overlays: every plane gets "<id>_u", the summoned look on the same surface, drawn right after it
  PLANES = viewer.summon_overlays
    ? planes.flatMap(p => [p, { id: `${p.id}_u`, src: p.src && `${p.src}_u`, poly: p.poly, over: p.id, eps: .002, fade: 'out', bones: p.bones, rough: p.rough, field: p.field }])
    : planes;
  PLANE = Object.fromEntries(PLANES.map(p => [p.id, p]));
}

// Surface depth of a plane at art px (X, Y) for depth sample d (0..1). ctx.mean: plane id → depth_mean.
export function surfaceZ(plane, X, Y, d, ctx) {
  // over: an overlay drawn on another plane's exact surface (eps in front), e.g. the relit torso
  if (plane.over) return surfaceZ(PLANE[plane.over], X, Y, d, ctx) + plane.eps;
  if (plane.parent) {
    const t = Math.min(1, Math.hypot(X - plane.pivot[0], Y - plane.pivot[1]) / plane.reach), u = t * t * (3 - 2 * t);
    return surfaceZ(PLANE[plane.parent], X, Y, d, ctx) + plane.eps + plane.lift * u;
  }
  const own = planeZ(plane, X, Y) + plane.relief * (d - (ctx.mean[plane.id] ?? .5));
  if (!plane.join) return own;
  const j = plane.join, t = Math.min(1, Math.hypot(X - j.at[0], Y - j.at[1]) / j.reach), u = t * t * (3 - 2 * t);
  const to = j.to || 'torso', T = PLANE[to], tz = T.z + j.off + T.relief * (d - (ctx.mean[to] ?? .5));
  return tz + (own - tz) * u;
}

export const CARD_W = 2;
// Camera distance used for multiplane compensation: a point at depth z is drawn at (cam − z)/cam of its art
// position, so seen head-on every plane projects exactly onto the printed art (no layer looks too big or too small).
export const CAM_Z = 7.3;
const comp = z => (CAM_Z - z) / CAM_Z;

// base depth of a plane at art px (X, Y): constant, or sloping back from a wing root
export function planeZ(plane, X, Y) {
  if (!plane.root) return plane.z;
  const d = Math.hypot(X - plane.root[0], Y - plane.root[1]) / plane.reach;
  const t = Math.min(1, d), u = t * t * (3 - 2 * t);
  return plane.rootZ + (plane.z - plane.rootZ) * u;
}
const CELL = 13;            // grid cell, art px
const PIN_PX = 95;          // window-cut pinning ramp, art px
const EDGE_Z = -.05;        // cut edges tuck in behind the frame

export function makeSpace(meta) {
  const [cw, ch] = meta.card;
  const [ax, ay, aw, ah] = meta.art_rect;
  const s = CARD_W / cw;
  const H = ch * s;
  const [ox, oy] = meta.offset || [0, 0];
  return {
    s, H, aw, ah, ox, oy, full: !!meta.space,
    x: px => (ax + px - cw / 2) * s,                 // art px → world
    y: py => (ch / 2 - ay - py) * s,
    artRect: [(ax - cw / 2) * s, (ch / 2 - ay) * s, aw * s, ah * s],   // left, top, w, h (world)
    // the printed window (inner edge of the bevel, pipeline/rewindow.py): the hole, walls and clip; art px
    // (above) stay the layers' coordinate frame. bgRect: the pixel box of the background plate.
    win: meta.window ? ltrb(meta.window) : [(ax - cw / 2) * s, (ch / 2 - ay) * s, aw * s, ah * s],
    bgRect: meta.bg_box ? ltrb(meta.bg_box) : [(ax - cw / 2) * s, (ch / 2 - ay) * s, aw * s, ah * s],
  };
  function ltrb([l, t, r, b]) { return [(l - cw / 2) * s, (ch / 2 - t) * s, (r - l) * s, (b - t) * s]; }
}

// ---- tiny affine math: {r: 3x3 row-major, t: xyz} ----
function mul(a, b, o) {          // o = a · b (affine)
  const ar = a.r, br = b.r, r = o.r;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = ar[i * 3] * br[j] + ar[i * 3 + 1] * br[3 + j] + ar[i * 3 + 2] * br[6 + j];
  for (let i = 0; i < 3; i++) o.t[i] = ar[i * 3] * b.t[0] + ar[i * 3 + 1] * b.t[1] + ar[i * 3 + 2] * b.t[2] + a.t[i];
  return o;
}
// ---- leaning and turning without leaving the plane ----
// A painted part tilted toward the viewer shows that it is flat. So rx (lean) and ry (turn) become what they look like
// from the front: the part gets shorter along that axis, by the true cosine for small angles and at most PRESS; its
// relief slides over itself (near points move further, which also turns the normals for the lights); and a lean
// presses the part down (toward the viewer) or lifts it (away). A part's points never change depth by leaning.
export const PRESS = .1;
const DROP = .1, SLIDE = .35;
export const press = a => 1 - PRESS * Math.tanh((1 - Math.cos(a)) / PRESS);
const slide = a => Math.max(-SLIDE, Math.min(SLIDE, Math.sin(a)));
function flatten(b, out) {
  const p = b.p;
  b.wx = (p ? p.wx : 0) + b.rx; b.wy = (p ? p.wy : 0) + b.ry;
  const kx = press(b.wy) / (p ? press(p.wy) : 1), ky = press(b.wx) / (p ? press(p.wx) : 1);     // the parent's is inherited
  const c = Math.cos(b.rz), s = Math.sin(b.rz), u = slide(b.ry), v = -slide(b.rx);
  out[0] = c * kx; out[1] = -s * ky; out[2] = c * u - s * v;
  out[3] = s * kx; out[4] = c * ky;  out[5] = s * u + c * v;
  out[6] = 0;      out[7] = 0;       out[8] = 1;
  return -DROP * Math.sin(b.rx) * b.reach;
}
const ident = () => ({ r: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]), t: new Float32Array(3) });

export class Skeleton {
  constructor(space, ctx = { mean: {} }, has = () => true) {
    this.bones = BONES.map(([id, parent, h, t]) => {
      const plane = PLANES.find(p => has(p.id) && p.bones.includes(id)) || PLANES.find(p => p.bones.includes(id));
      const [hx, hy] = h, [tx, ty] = t;
      const z = plane ? surfaceZ(plane, hx, hy, ctx.mean[plane.id] ?? ctx.mean.torso ?? .5, ctx) : .05;
      return { id, parent, headPx: [hx, hy], tailPx: [tx, ty], pivot: [space.x(hx) * comp(z), space.y(hy) * comp(z), z],
        rx: 0, ry: 0, rz: 0, tx: 0, ty: 0, tz: 0, sc: 1, world: ident(), local: ident() };
    });
    this.byId = Object.fromEntries(this.bones.map(b => [b.id, b]));
    for (const b of this.bones) b.p = b.parent ? this.byId[b.parent] : null;
    // reach: how far above (+) or below (−) its hinge a bone's chain extends, world units (what a lean presses down)
    for (const b of this.bones) {
      b.reach = 0; b.wx = b.wy = 0;
      for (const q of this.bones) {
        let a = q; while (a && a !== b) a = a.p;
        const d = space.y(q.tailPx[1]) - space.y(b.headPx[1]);
        if (a && Math.abs(d) > Math.abs(b.reach)) b.reach = d;
      }
    }
    for (const id of ['root', 'body', 'chest']) if (this.byId[id]) this.byId[id].reach = Math.abs(this.byId[id].reach);   // a trunk leans from its top
  }
  reset() { for (const b of this.bones) { b.rx = b.ry = b.rz = b.tx = b.ty = b.tz = 0; b.sc = 1; } }
  update() {
    const tmp = ident();
    for (const b of this.bones) {           // parents come first in BONES
      const L = b.local, [px, py, pz] = b.pivot;
      const drop = flatten(b, L.r);
      if (b.sc !== 1) for (let i = 0; i < 9; i++) L.r[i] *= b.sc;
      // T(pivot + t) · R · T(-pivot)
      L.t[0] = px + b.tx - (L.r[0] * px + L.r[1] * py + L.r[2] * pz);
      L.t[1] = py + b.ty + drop - (L.r[3] * px + L.r[4] * py + L.r[5] * pz);
      L.t[2] = pz + b.tz - (L.r[6] * px + L.r[7] * py + L.r[8] * pz);
      if (b.p) { mul(b.p.world, L, tmp); b.world.r.set(tmp.r); b.world.t.set(tmp.t); }
      else { b.world.r.set(L.r); b.world.t.set(L.t); }
    }
  }
}

function segDist(px, py, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy);
}

// ---- part thickness ----
// Each part is a relief, not a sheet: its depth map (surfaceZ) deepened by `gain`, on a body that is full in the middle
// and thins out to nothing over `radius` art px toward the part's own silhouette (a painted leg has no depth detail,
// but it is still round). Head-on this projects exactly onto the print (comp). The normals keep the plain depth map's,
// so the lights, and the printed tone, stay as they were. viewer.volume: { bulge, radius, gain }; bulge 0 = off.
export const VOLUME = { bulge: .12, radius: 130, gain: 1.5 };
export function makeVolume(alpha, w, h, { radius }) {
  const c = 4, pad = 1, gw = Math.ceil(w / c) + 2 * pad + 1, gh = Math.ceil(h / c) + 2 * pad + 1, D = new Float32Array(gw * gh), S2 = Math.SQRT2;
  for (let j = pad; j < gh - pad; j++) for (let i = pad; i < gw - pad; i++) {
    const x = (i - pad) * c, y = (j - pad) * c;
    D[j * gw + i] = x < w && y < h && alpha[y * w + x] > 40 ? 1e6 : 0;
  }
  const at = (i, j) => D[j * gw + i];           // chamfer distance to the silhouette, two passes
  for (let j = 1; j < gh - 1; j++) for (let i = 1; i < gw - 1; i++)
    D[j * gw + i] = Math.min(at(i, j), at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + S2, at(i + 1, j - 1) + S2);
  for (let j = gh - 2; j > 0; j--) for (let i = gw - 2; i > 0; i--)
    D[j * gw + i] = Math.min(at(i, j), at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + S2, at(i - 1, j + 1) + S2);
  // a quarter-ellipse profile, then smoothed, so the medial ridge of the distance does not crease the form
  const E = D.map(d => Math.min(1, d * c / (radius * 1.5)));
  for (let i = 0; i < D.length; i++) { const t = Math.min(1, D[i] * c / radius); D[i] = Math.sqrt(1 - (1 - t) * (1 - t)); }
  const B = boxBlur(D, gw, gh, Math.max(1, Math.round(radius / c / 8))), G = boxBlur(E, gw, gh, Math.round(radius / c / 3));
  const read = B => (x, y) => {                  // crop px → 0 at the edge … 1 inside
    const fx = Math.max(0, Math.min(gw - 1.001, x / c + pad)), fy = Math.max(0, Math.min(gh - 1.001, y / c + pad));
    const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, o = j * gw + i;
    return (B[o] * (1 - u) + B[o + 1] * u) * (1 - v) + (B[o + gw] * (1 - u) + B[o + gw + 1] * u) * v;
  };
  // .gentle: the same body without a steep rim, for what moves paint sideways (flatten's slide must never fold it)
  return Object.assign(read(B), { gentle: read(G) });
}

// Build the grid for one plane. alpha/depth: Uint8 arrays of the crop (w×h), box: crop rect in art px.
export function buildPlane(plane, box, alpha, depth, space, skel, ctx) {
  const [x0, y0, x1, y1] = box, w = x1 - x0, h = y1 - y0;
  const nx = Math.ceil(w / CELL), ny = Math.ceil(h / CELL);
  // occupied cells (dilated by one), sampled from alpha
  const occ = new Uint8Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let hit = 0;
    for (let y = j * CELL; y < Math.min(h, (j + 1) * CELL) && !hit; y += 2)
      for (let x = i * CELL; x < Math.min(w, (i + 1) * CELL); x += 2) if (alpha[y * w + x] > 40) { hit = 1; break; }
    occ[j * nx + i] = hit;
  }
  const keep = new Uint8Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let k = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const a = i + di, b = j + dj;
      if (a >= 0 && b >= 0 && a < nx && b < ny && occ[b * nx + a]) k = 1;
    }
    keep[j * nx + i] = k;
  }
  // vertices on the used cell corners only
  const vid = new Int32Array((nx + 1) * (ny + 1)).fill(-1);
  let nv = 0;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (keep[j * nx + i])
    for (const [a, b] of [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]]) if (vid[b * (nx + 1) + a] < 0) vid[b * (nx + 1) + a] = nv++;
  const rest = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), uvs = new Float32Array(nv * 2), soft = new Float32Array(nv);      // soft: gentle depth, what a lean or turn slides the paint by
  const pin = new Float32Array(nv), paint = new Uint8Array(nv);     // paint: the vertex lies on the painted part
  // weighted mesh (ctx.field): every vertex blends up to 4 bones from the card's shared weight field; otherwise
  // (cutout rigs) the plane's own bones by distance
  const field = plane.poly ? null : (plane.field && ctx.fields?.[plane.field]) || ctx.field;     // a plane may weigh by its own field (plane.field)
  const bones = field && !plane.poly ? field.bones.map(id => skel.byId[id]) : plane.bones.map(id => skel.byId[id]);
  const K = field ? Math.min(4, bones.length) : Math.min(3, bones.length);
  const wIdx = new Uint8Array(nv * K), wVal = new Float32Array(nv * K);
  const dAt = (x, y) => depth[Math.min(h - 1, Math.max(0, Math.round(y))) * w + Math.min(w - 1, Math.max(0, Math.round(x)))] / 255;
  const zAt = (x, y) => surfaceZ(plane, x0 + x - space.ox, y0 + y - space.oy, dAt(x, y), ctx);
  // an overlay (relit look, printed ring) rides the body of the plane it covers
  const vol = ctx.volume ?? VOLUME, relief = (PLANE[plane.over] ?? PLANE[plane.parent] ?? plane).relief ?? .14;
  ctx.vol ??= {};
  // and so do the rigid pieces of one layer (ctx.whole: the uncut layer's alpha)
  const body = (PLANE[plane.over] ?? plane).src ?? plane.over ?? plane.id;
  if (vol.bulge && !ctx.vol[body]) { const f = makeVolume(ctx.whole?.[body] ?? alpha, w, h, vol); ctx.vol[body] = Object.assign((X, Y) => f(X - x0, Y - y0), { gentle: (X, Y) => f.gentle(X - x0, Y - y0) }); }
  const full = vol.bulge ? ctx.vol[body] : null;
  const mean = ctx.mean[plane.over || plane.id] ?? .5;
  const thick = (x, y) => {
    if (!full) return 0;
    const t = full(x0 + x, y0 + y);
    return vol.bulge * (t - .6) + (vol.gain - 1) * relief * (dAt(x, y) - mean) * t;
  };
  for (let b = 0; b <= ny; b++) for (let a = 0; a <= nx; a++) {
    const v = vid[b * (nx + 1) + a];
    if (v < 0) continue;
    const lx = Math.min(w, a * CELL), ly = Math.min(h, b * CELL);
    const X = x0 + lx - space.ox, Y = y0 + ly - space.oy;          // art px (may lie outside the window)
    // a window-cropped character is pinned at the cut; a complete (outpainted) one moves freely
    const edge = space.full ? PIN_PX : Math.min(X, Y, space.aw - X, space.ah - Y);
    const e = Math.max(0, Math.min(1, edge / PIN_PX)), es = e * e * (3 - 2 * e);
    let z = zAt(lx, ly) + thick(lx, ly);
    z = Math.min(z, EDGE_Z + (z - EDGE_Z) * es);
    soft[v] = surfaceZ(plane, X, Y, mean, ctx) + (full ? vol.bulge / 2 * full.gentle(x0 + lx, y0 + ly) : 0);
    rest[v * 3] = space.x(X) * comp(z); rest[v * 3 + 1] = space.y(Y) * comp(z); rest[v * 3 + 2] = z;
    pin[v] = 1 - es;
    paint[v] = lx < w && ly < h && alpha[ly * w + lx] > 40 ? 1 : 0;
    uvs[v * 2] = lx / w; uvs[v * 2 + 1] = ly / h;
    // normal from the relief (world units per px = space.s)
    const g = 6;
    const dzx = (zAt(lx + g, ly) - zAt(lx - g, ly)) / (2 * g * space.s);
    const dzy = -(zAt(lx, ly + g) - zAt(lx, ly - g)) / (2 * g * space.s);
    const il = 1 / Math.hypot(dzx, dzy, 1);
    nrm[v * 3] = -dzx * il; nrm[v * 3 + 1] = -dzy * il; nrm[v * 3 + 2] = il;
    if (field) {
      const ws = field.sample(X, Y);
      for (let k = 0; k < K; k++) { wIdx[v * K + k] = ws[k][0]; wVal[v * K + k] = ws[k][1]; }
      continue;
    }
    // bone weights: inverse distance to the bone segments, top K
    const ws = bones.map((bn, k) => [k, Math.pow(1 / (segDist(X, Y, bn.headPx, bn.tailPx) + 35), 4)]);
    if (plane.join) {     // at the joint the plane rides its first bone only (the one the torso rides), easing out
      const j = plane.join, t = Math.min(1, Math.hypot(X - j.at[0], Y - j.at[1]) / j.reach), u = t * t * (3 - 2 * t);
      const tot = ws.reduce((s, w) => s + w[1], 0);
      for (const w of ws) w[1] = w[1] / tot * u;
      ws[0][1] += 1 - u;
    }
    ws.sort((p, q) => q[1] - p[1]);
    let sum = 0;
    for (let k = 0; k < K; k++) sum += ws[k][1];
    for (let k = 0; k < K; k++) { wIdx[v * K + k] = ws[k][0]; wVal[v * K + k] = ws[k][1] / sum; }
  }
  const idx = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (keep[j * nx + i]) {
    const a = vid[j * (nx + 1) + i], b = vid[j * (nx + 1) + i + 1], c = vid[(j + 1) * (nx + 1) + i], d = vid[(j + 1) * (nx + 1) + i + 1];
    idx.push(a, c, b, b, c, d);      // CCW seen from +z (y up, rows go down)
  }
  return { rest, soft, nrm, uvs, pin, paint, wIdx, wVal, K, bones, indices: new Uint32Array(idx), count: nv };
}

// Skin one plane into the geometry's position / normal arrays.
export function skin(pl, pos, nor) {
  const { rest, soft, nrm, pin, wIdx, wVal, K, bones, count } = pl;
  for (let v = 0; v < count; v++) {
    const x = rest[v * 3], y = rest[v * 3 + 1], z = rest[v * 3 + 2], g = soft[v];
    const nx = nrm[v * 3], ny = nrm[v * 3 + 1], nz = nrm[v * 3 + 2];
    let px = 0, py = 0, pz = 0, qx = 0, qy = 0, qz = 0;
    for (let k = 0; k < K; k++) {
      const w = wVal[v * K + k];
      if (w < 1e-3) continue;
      const M = bones[wIdx[v * K + k]].world, r = M.r, t = M.t;
      px += w * (r[0] * x + r[1] * y + r[2] * g + t[0]);
      py += w * (r[3] * x + r[4] * y + r[5] * g + t[1]);
      pz += w * (r[6] * x + r[7] * y + r[8] * z + t[2]);
      qx += w * (r[0] * nx + r[1] * ny + r[2] * nz);
      qy += w * (r[3] * nx + r[4] * ny + r[5] * nz);
      qz += w * (r[6] * nx + r[7] * ny + r[8] * nz);
    }
    const p = pin[v];
    if (p > 0) {
      // in-plane pinning ramps in; depth pinning is stronger, so the cut edge stays tucked behind the frame
      const pzk = Math.min(1, p * 2.5);
      px += (x - px) * p; py += (y - py) * p; pz += (z - pz) * pzk;
      qx += (nx - qx) * p; qy += (ny - qy) * p; qz += (nz - qz) * p;
    }
    const il = 1 / (Math.hypot(qx, qy, qz) || 1);
    pos[v * 3] = px; pos[v * 3 + 1] = py; pos[v * 3 + 2] = pz;
    nor[v * 3] = qx * il; nor[v * 3 + 1] = qy * il; nor[v * 3 + 2] = qz * il;
  }
}

// ---- weight field for weighted meshes (Spine-style skinning) ----
// W (cards/pixi3d/<slug>.json → viewer.weights): { cell: art px per grid cell, default: bone for unlabelled area,
// regions: [{ bone, poly, blend }] in priority order (first wins) }. Each region's indicator is blurred by its blend
// radius (art px) and the bones are normalised per point, so weights ease from one bone into the next across a
// joint. The field is shared by every layer: where two layers overlap (an arm under the shoulder pad) they get the
// same weights and move together, so a bend never opens a gap between layers.
function inPoly(x, y, P) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function boxBlur(src, w, h, r) {
  const a = Float32Array.from(src), b = new Float32Array(w * h);
  if (r < 1) return a;
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) {            // horizontal a → b
      const row = y * w;
      let acc = 0;
      for (let x = -r; x <= r; x++) acc += a[row + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) {
        b[row + x] = acc / (2 * r + 1);
        acc += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < w; x++) {            // vertical b → a
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += b[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) {
        a[y * w + x] = acc / (2 * r + 1);
        acc += b[Math.min(h - 1, y + r + 1) * w + x] - b[Math.max(0, y - r) * w + x];
      }
    }
  }
  return a;
}
export function makeField(W, meta) {
  const cell = W.cell || 4;
  const [cw, ch] = meta.space || meta.art, [ox, oy] = meta.offset || [0, 0];
  const gw = Math.ceil(cw / cell), gh = Math.ceil(ch / cell);
  const label = new Int16Array(gw * gh).fill(-1);
  const bones = [W.default || 'body'];
  const regions = W.regions.map(r => {
    if (!bones.includes(r.bone)) bones.push(r.bone);
    const xs = r.poly.map(p => p[0]), ys = r.poly.map(p => p[1]);
    return { ...r, k: bones.indexOf(r.bone), bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
  });
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const X = (i + .5) * cell - ox, Y = (j + .5) * cell - oy;
    for (const r of regions) {
      if (X < r.bb[0] || X > r.bb[2] || Y < r.bb[1] || Y > r.bb[3]) continue;
      if (inPoly(X, Y, r.poly)) { label[j * gw + i] = r.k; break; }
    }
  }
  const blendOf = k => k === 0 ? (W.default_blend ?? 40) : Math.max(...regions.filter(r => r.k === k).map(r => r.blend ?? 40));
  const grids = bones.map((_, k) => {
    const ind = new Float32Array(gw * gh);
    for (let q = 0; q < ind.length; q++) ind[q] = (label[q] === k || (k === 0 && label[q] < 0)) ? 1 : 0;
    return boxBlur(ind, gw, gh, Math.round(blendOf(k) / cell / 1.7));
  });
  const at = (g, X, Y) => {
    const fx = Math.min(gw - 1.001, Math.max(0, (X + ox) / cell - .5)), fy = Math.min(gh - 1.001, Math.max(0, (Y + oy) / cell - .5));
    const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, o = j * gw + i;
    return (g[o] * (1 - u) + g[o + 1] * u) * (1 - v) + (g[o + gw] * (1 - u) + g[o + gw + 1] * u) * v;
  };
  return {
    bones, label, gw, gh, cell,
    sample(X, Y) {
      const ws = grids.map((g, k) => [k, at(g, X, Y)]).sort((a, b) => b[1] - a[1]).slice(0, 4);
      // drop slivers (< 2%) so a vertex is not tugged by a bone that barely reaches it
      for (const w of ws) if (w[1] < .02) w[1] = 0;
      const sum = ws.reduce((s, w) => s + w[1], 0) || 1;
      if (ws[0][1] === 0) return [[0, 1], [0, 0], [0, 0], [0, 0]];
      return ws.map(([k, w]) => [k, w / sum]).concat([[0, 0], [0, 0], [0, 0]]).slice(0, 4);
    },
  };
}
