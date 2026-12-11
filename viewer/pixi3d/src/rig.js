// Multi-plane rig: one skeleton in card-local 3D space, six depth planes skinned to it on the CPU.
//
// Space: world units, card centred at the origin, width 2, y up, +z toward the viewer, card face at z = 0.
// Bones are hinges with a full 3D rotation (rx pitch toward the viewer, ry yaw, rz in-plane bend) plus a
// translation, so a wing can swing out of the card and the head can come at the camera, not only slide in 2D.
// Planes are relief grids (z from depth.png) that only cover opaque cells, so the shadow pass, which does not
// read textures, still casts the silhouette instead of a rectangle.

// Bone hinges in art-window pixels (the full character extends past 0..1301 × 0..1304). Names shared with the
// optional Spine rig so it can drive them; l_fore / r_fore (elbow → wrist) and the *2 finger segments are ours only.
export const BONES = [
  ['root', null, [650, 860], [650, 780]],
  ['body', 'root', [520, 939], [677, 678]],
  ['chest', 'body', [677, 678], [703, 548]],
  ['neck1', 'chest', [690, 561], [611, 417]],
  ['neck2', 'neck1', [611, 417], [637, 319]],
  ['head', 'neck2', [637, 319], [989, 170]],
  ['jaw', 'head', [760, 350], [960, 400]],
  ['arm1', 'chest', [850, 700], [905, 825]],
  ['arm2', 'arm1', [905, 825], [1080, 760]],
  ['tail1', 'body', [440, 880], [110, 905]],
  ['tail2', 'tail1', [110, 905], [0, 1050]],
  ['tail3', 'tail2', [0, 1050], [200, 1060]],
  ['leg_b', 'body', [390, 1040], [245, 985]],
  ['leg_b2', 'leg_b', [245, 985], [155, 1135]],
  ['foot_b', 'leg_b2', [155, 1135], [40, 1220]],
  ['leg_f', 'body', [520, 1000], [535, 1180]],
  // near (left) wing: shoulder → elbow → wrist → fingers
  ['l_arm', 'chest', [497, 644], [430, 450]],
  ['l_fore', 'l_arm', [430, 450], [372, 250]],
  ['l_up', 'l_fore', [372, 250], [-30, -70]],
  ['l_up2', 'l_up', [-30, -70], [-430, -380]],
  ['l_mid', 'l_fore', [372, 250], [-390, 320]],
  ['l_low', 'l_fore', [372, 250], [72, 694]],
  // far (right) wing
  ['r_arm', 'chest', [840, 590], [950, 380]],
  ['r_fore', 'r_arm', [950, 380], [1060, 185]],
  ['r_up', 'r_fore', [1060, 185], [1330, 110]],
  ['r_up2', 'r_up', [1330, 110], [1600, 65]],
  ['r_mid', 'r_fore', [1060, 185], [1222, 494]],
  ['r_low', 'r_fore', [1041, 261], [1028, 600]],
];

// Plane stack, back to front. Planes whose layers exist in layers.json are used (old caches: tail/leg/arm/torso/
// neck; rig caches from pipeline/rig_parts.py: rigid segments with overlap caps).
// join: near `at` the plane's surface follows the torso's (same depth + relief, `off` in front/behind), easing to its
// own depth over `reach` art px, so planes don't slide apart (parallax) at a joint when the dragon turns.
// parent (rigid segments): the surface is the parent's surface + eps (behind it at the joint, so the parent hides the
// cap) + lift easing in with distance from the segment's pivot. Every segment rides one bone, unweighted: a cutout
// rig, no mesh deformation.
export const PLANES = [
  // wings slope back from the shoulder (root) to z at the tips, so they stay attached seen from the side
  { id: 'wing_far', z: -.34, root: [840, 590], rootZ: .03, reach: 520, relief: .10, bones: ['r_arm', 'r_fore', 'r_up', 'r_up2', 'r_mid', 'r_low'], rough: .55 },
  { id: 'wing_near', z: -.16, root: [497, 644], rootZ: .04, reach: 560, relief: .10, bones: ['l_arm', 'l_fore', 'l_up', 'l_up2', 'l_mid', 'l_low'], rough: .55 },
  { id: 'tail_b', parent: 'tail_a', pivot: [110, 905], eps: -.01, lift: -.05, reach: 260, bones: ['tail2'], rough: .4 },
  { id: 'tail_a', parent: 'torso', pivot: [440, 880], eps: -.01, lift: -.05, reach: 320, bones: ['tail1'], rough: .4 },
  { id: 'tail', z: -.03, relief: .14, join: { at: [470, 880], reach: 300, off: -.012 }, bones: ['body'], rough: .4 },
  { id: 'foot', parent: 'shin', pivot: [155, 1135], eps: -.01, lift: .01, reach: 120, bones: ['foot_b'], rough: .4 },
  { id: 'shin', parent: 'thigh', pivot: [245, 985], eps: -.01, lift: .02, reach: 150, bones: ['leg_b2'], rough: .4 },
  { id: 'thigh', parent: 'torso', pivot: [390, 1040], eps: -.01, lift: .02, reach: 150, bones: ['leg_b'], rough: .4 },
  { id: 'leg', z: .02, relief: .1, join: { at: [520, 985], reach: 170, off: -.008 }, bones: ['body'], rough: .4 },
  { id: 'arm_fore', parent: 'arm_up', pivot: [905, 825], eps: -.01, lift: .12, reach: 220, bones: ['arm2'], rough: .38 },
  { id: 'arm_up', parent: 'torso', pivot: [850, 700], eps: -.01, lift: .06, reach: 170, bones: ['arm1'], rough: .38 },
  { id: 'torso', z: .07, relief: .16, bones: ['body'], rough: .38 },
  { id: 'neck', z: .17, relief: .14, join: { at: [690, 575], reach: 260, off: .012 }, bones: ['chest', 'neck1', 'neck2', 'head'], rough: .35 },
  { id: 'jaw', parent: 'neck', pivot: [760, 350], eps: .01, lift: 0, reach: 100, bones: ['jaw'], rough: .35 },
  { id: 'arm', z: .26, relief: .12, join: { at: [800, 660], reach: 220, off: .012 }, bones: ['body'], rough: .38 },
];
const PLANE = Object.fromEntries(PLANES.map(p => [p.id, p]));

// Surface depth of a plane at art px (X, Y) for depth sample d (0..1). ctx.mean: plane id → depth_mean.
export function surfaceZ(plane, X, Y, d, ctx) {
  if (plane.parent) {
    const t = Math.min(1, Math.hypot(X - plane.pivot[0], Y - plane.pivot[1]) / plane.reach), u = t * t * (3 - 2 * t);
    return surfaceZ(PLANE[plane.parent], X, Y, d, ctx) + plane.eps + plane.lift * u;
  }
  const own = planeZ(plane, X, Y) + plane.relief * (d - (ctx.mean[plane.id] ?? .5));
  if (!plane.join) return own;
  const j = plane.join, t = Math.min(1, Math.hypot(X - j.at[0], Y - j.at[1]) / j.reach), u = t * t * (3 - 2 * t);
  const T = PLANE.torso, tz = T.z + j.off + T.relief * (d - (ctx.mean.torso ?? .5));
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
  };
}

// ---- tiny affine math: {r: 3x3 row-major, t: xyz} ----
function eulerToMat(rx, ry, rz, out) {
  const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz);
  // R = Rz · Ry · Rx
  out[0] = cz * cy; out[1] = cz * sy * sx - sz * cx; out[2] = cz * sy * cx + sz * sx;
  out[3] = sz * cy; out[4] = sz * sy * sx + cz * cx; out[5] = sz * sy * cx - cz * sx;
  out[6] = -sy;     out[7] = cy * sx;                out[8] = cy * cx;
  return out;
}
function mul(a, b, o) {          // o = a · b (affine)
  const ar = a.r, br = b.r, r = o.r;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = ar[i * 3] * br[j] + ar[i * 3 + 1] * br[3 + j] + ar[i * 3 + 2] * br[6 + j];
  for (let i = 0; i < 3; i++) o.t[i] = ar[i * 3] * b.t[0] + ar[i * 3 + 1] * b.t[1] + ar[i * 3 + 2] * b.t[2] + a.t[i];
  return o;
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
  }
  reset() { for (const b of this.bones) { b.rx = b.ry = b.rz = b.tx = b.ty = b.tz = 0; b.sc = 1; } }
  update() {
    const tmp = ident();
    for (const b of this.bones) {           // parents come first in BONES
      const L = b.local, [px, py, pz] = b.pivot;
      eulerToMat(b.rx, b.ry, b.rz, L.r);
      if (b.sc !== 1) for (let i = 0; i < 9; i++) L.r[i] *= b.sc;
      // T(pivot + t) · R · T(-pivot)
      L.t[0] = px + b.tx - (L.r[0] * px + L.r[1] * py + L.r[2] * pz);
      L.t[1] = py + b.ty - (L.r[3] * px + L.r[4] * py + L.r[5] * pz);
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
  const rest = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), uvs = new Float32Array(nv * 2);
  const pin = new Float32Array(nv);
  const bones = plane.bones.map(id => skel.byId[id]);
  const K = Math.min(3, bones.length);
  const wIdx = new Uint8Array(nv * K), wVal = new Float32Array(nv * K);
  const dAt = (x, y) => depth[Math.min(h - 1, Math.max(0, Math.round(y))) * w + Math.min(w - 1, Math.max(0, Math.round(x)))] / 255;
  const zAt = (x, y) => surfaceZ(plane, x0 + x - space.ox, y0 + y - space.oy, dAt(x, y), ctx);
  for (let b = 0; b <= ny; b++) for (let a = 0; a <= nx; a++) {
    const v = vid[b * (nx + 1) + a];
    if (v < 0) continue;
    const lx = Math.min(w, a * CELL), ly = Math.min(h, b * CELL);
    const X = x0 + lx - space.ox, Y = y0 + ly - space.oy;          // art px (may lie outside the window)
    // a window-cropped character is pinned at the cut; a complete (outpainted) one moves freely
    const edge = space.full ? PIN_PX : Math.min(X, Y, space.aw - X, space.ah - Y);
    const e = Math.max(0, Math.min(1, edge / PIN_PX)), es = e * e * (3 - 2 * e);
    let z = zAt(lx, ly);
    z = Math.min(z, EDGE_Z + (z - EDGE_Z) * es);
    rest[v * 3] = space.x(X) * comp(z); rest[v * 3 + 1] = space.y(Y) * comp(z); rest[v * 3 + 2] = z;
    pin[v] = 1 - es;
    uvs[v * 2] = lx / w; uvs[v * 2 + 1] = ly / h;
    // normal from the relief (world units per px = space.s)
    const g = 6;
    const dzx = (zAt(lx + g, ly) - zAt(lx - g, ly)) / (2 * g * space.s);
    const dzy = -(zAt(lx, ly + g) - zAt(lx, ly - g)) / (2 * g * space.s);
    const il = 1 / Math.hypot(dzx, dzy, 1);
    nrm[v * 3] = -dzx * il; nrm[v * 3 + 1] = -dzy * il; nrm[v * 3 + 2] = il;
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
  return { rest, nrm, uvs, pin, wIdx, wVal, K, bones, indices: new Uint32Array(idx), count: nv };
}

// Skin one plane into the geometry's position / normal arrays.
export function skin(pl, pos, nor) {
  const { rest, nrm, pin, wIdx, wVal, K, bones, count } = pl;
  for (let v = 0; v < count; v++) {
    const x = rest[v * 3], y = rest[v * 3 + 1], z = rest[v * 3 + 2];
    const nx = nrm[v * 3], ny = nrm[v * 3 + 1], nz = nrm[v * 3 + 2];
    let px = 0, py = 0, pz = 0, qx = 0, qy = 0, qz = 0;
    for (let k = 0; k < K; k++) {
      const w = wVal[v * K + k];
      if (w < 1e-3) continue;
      const M = bones[wIdx[v * K + k]].world, r = M.r, t = M.t;
      px += w * (r[0] * x + r[1] * y + r[2] * z + t[0]);
      py += w * (r[3] * x + r[4] * y + r[5] * z + t[1]);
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
