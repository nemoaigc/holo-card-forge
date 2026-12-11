// Two-bone IK for the weighted-mesh rig (rig.js Skeleton): upper arm + forearm, thigh + shin.
//
// A bone's local transform is T(pivot + t) · R · T(−pivot) with R = Rz·Ry·Rx, in its parent's rest space (every
// pivot is a rest-pose point). The solver works in the upper bone's parent space: the target (card-local) goes
// through the inverse of the parent's world transform, the elbow / knee is placed with the law of cosines in the
// plane of the target and a pole direction, and each bone gets the shortest-arc rotation from its rest direction
// to the solved one (no twist, so a planar part never rolls edge-on by itself). The angles come back as Euler
// rx, ry, rz, are clamped to the joint limits and blended with the FK pose by the IK weight.

const V = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]),
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
};
export { V };

// apply an affine {r (3×3 row-major, may carry a uniform scale), t}
export const xform = (M, p) => [0, 1, 2].map(i => M.r[i * 3] * p[0] + M.r[i * 3 + 1] * p[1] + M.r[i * 3 + 2] * p[2] + M.t[i]);
// inverse of an affine with an invertible 3×3
export function invXform(M, p) {
  const r = M.r, q = [p[0] - M.t[0], p[1] - M.t[1], p[2] - M.t[2]];
  const a = r[0], b = r[1], c = r[2], d = r[3], e = r[4], f = r[5], g = r[6], h = r[7], i = r[8];
  const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
  const det = a * A + b * B + c * C || 1e-9;
  const inv = [A, -(b * i - c * h), b * f - c * e, B, a * i - c * g, -(a * f - c * d), C, -(a * h - b * g), a * e - b * d];
  return [0, 1, 2].map(k => (inv[k * 3] * q[0] + inv[k * 3 + 1] * q[1] + inv[k * 3 + 2] * q[2]) / det);
}
// rotation part of an affine with its uniform scale divided out
export function rotOf(M) {
  const s = Math.cbrt(Math.abs(det3(M.r))) || 1;
  return Array.from(M.r, x => x / s);
}
const det3 = r => r[0] * (r[4] * r[8] - r[5] * r[7]) - r[1] * (r[3] * r[8] - r[5] * r[6]) + r[2] * (r[3] * r[7] - r[4] * r[6]);
export const mat3mul = (a, b) => {
  const o = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return o;
};
export const transpose = r => [r[0], r[3], r[6], r[1], r[4], r[7], r[2], r[5], r[8]];

// shortest-arc rotation taking unit u onto unit v (row-major 3×3)
export function arc(u, v) {
  const k = V.cross(u, v), c = V.dot(u, v);
  if (c < -.9999) {                     // opposite: half turn about any perpendicular
    const p = V.norm(Math.abs(u[0]) < .9 ? V.cross(u, [1, 0, 0]) : V.cross(u, [0, 1, 0]));
    return [2 * p[0] * p[0] - 1, 2 * p[0] * p[1], 2 * p[0] * p[2], 2 * p[1] * p[0], 2 * p[1] * p[1] - 1, 2 * p[1] * p[2], 2 * p[2] * p[0], 2 * p[2] * p[1], 2 * p[2] * p[2] - 1];
  }
  const f = 1 / (1 + c), [x, y, z] = k;
  return [
    1 - f * (y * y + z * z), -z + f * x * y, y + f * x * z,
    z + f * x * y, 1 - f * (x * x + z * z), -x + f * y * z,
    -y + f * x * z, x + f * y * z, 1 - f * (x * x + y * y),
  ];
}

// R = Rz·Ry·Rx → [rx, ry, rz]
export function euler(r) {
  const ry = Math.asin(Math.max(-1, Math.min(1, -r[6])));
  return [Math.atan2(r[7], r[8]), ry, Math.atan2(r[3], r[0])];
}
export function eulerMat(rx, ry, rz) {
  const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz);
  return [cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx, sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx, -sy, cy * sx, cy * cx];
}

const clampTo = (x, lim) => lim ? Math.max(lim[0], Math.min(lim[1], x)) : x;

/**
 * Solve one chain. skel must be updated (world matrices current) for the parent of `upper`.
 * chain: { upper, lower, end: [X, Y] art px of the effector (rest), pole: [x, y, z] direction in the parent's rest
 * space the elbow/knee bends toward }. target: card-local [x, y, z]. lim: { bone: { rx, ry, rz } } joint limits.
 * Returns { upper: [rx, ry, rz], lower: [rx, ry, rz], err } (err: world distance left after clamping, before limits).
 */
export function solve2(skel, chain, target, lim = {}) {
  const U = skel.byId[chain.upper], L = skel.byId[chain.lower], P = U.p;
  const S = Array.from(U.pivot), E = Array.from(L.pivot), W = chain.endRest;
  const T = P ? invXform(P.world, target) : target;
  const a = V.len(V.sub(E, S)), b = V.len(V.sub(W, E));
  let d = V.sub(T, S), dl = V.len(d);
  const lo = Math.abs(a - b) + 1e-4, hi = (a + b) * .9995;
  const err = Math.max(0, dl - hi, lo - dl);
  dl = Math.max(lo, Math.min(hi, dl));
  const dn = V.norm(d);
  // elbow: angle at the shoulder between the target line and the upper bone
  const cosA = Math.max(-1, Math.min(1, (a * a + dl * dl - b * b) / (2 * a * dl)));
  const sinA = Math.sqrt(1 - cosA * cosA);
  let pole = chain.pole;
  let pn = V.sub(pole, V.mul(dn, V.dot(pole, dn)));
  if (V.len(pn) < 1e-5) pn = Math.abs(dn[2]) < .9 ? V.cross(dn, [0, 0, 1]) : V.cross(dn, [1, 0, 0]);
  pn = V.norm(pn);
  const Ep = V.add(S, V.mul(V.add(V.mul(dn, cosA), V.mul(pn, sinA)), a));
  const Wp = V.add(S, V.mul(dn, dl));
  const Ru = arc(V.norm(V.sub(E, S)), V.norm(V.sub(Ep, S)));
  // lower: in the upper bone's frame, rest forearm direction → solved direction brought back by Ruᵀ
  const want = V.norm(V.sub(Wp, Ep));
  const Rl = arc(V.norm(V.sub(W, E)), mvec(transpose(Ru), want));
  const u = euler(Ru), l = euler(Rl);
  const lu = lim[chain.upper] || {}, ll = lim[chain.lower] || {};
  return {
    upper: [clampTo(u[0], lu.rx), clampTo(u[1], lu.ry), clampTo(u[2], lu.rz)],
    lower: [clampTo(l[0], ll.rx), clampTo(l[1], ll.ry), clampTo(l[2], ll.rz)],
    raw: [u, l], err,
  };
}
export const mvec = (r, v) => [r[0] * v[0] + r[1] * v[1] + r[2] * v[2], r[3] * v[0] + r[4] * v[1] + r[5] * v[2], r[6] * v[0] + r[7] * v[1] + r[8] * v[2]];

/**
 * Local Euler angles that give a bone the world orientation `want` (row-major 3×3, card-local), clamped:
 * a planted hand or foot keeps its attitude while the limb above it moves.
 */
export function orient(bone, want, lim = {}) {
  const Rp = bone.p ? rotOf(bone.p.world) : [1, 0, 0, 0, 1, 0, 0, 0, 1];
  const e = euler(mat3mul(transpose(Rp), want));
  return [clampTo(e[0], lim.rx), clampTo(e[1], lim.ry), clampTo(e[2], lim.rz)];
}

/**
 * Leg IK in the sagittal plane: the thigh and shin turn about x only (rx, knee toward the viewer), plus a small
 * in-plane rz on the thigh to aim sideways. No shortest-arc flips when the target passes over the hip, and a planar
 * leg never rolls edge-on sideways. Same inputs and output as solve2.
 */
export function solvePlanar(skel, chain, target, lim = {}) {
  const U = skel.byId[chain.upper], L = skel.byId[chain.lower], P = U.p;
  const S = U.pivot, E = L.pivot, W = chain.endRest;
  const T = P ? invXform(P.world, target) : target;
  const ang = (y, z) => Math.atan2(z, y);
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const a = Math.hypot(E[1] - S[1], E[2] - S[2]), b = Math.hypot(W[1] - E[1], W[2] - E[2]);
  const ty = T[1] - S[1], tz = T[2] - S[2];
  let d = Math.hypot(ty, tz);
  const lo = Math.abs(a - b) + 1e-4, hi = (a + b) * .9995;
  const err0 = Math.max(0, d - hi, lo - d);
  d = Math.max(lo, Math.min(hi, d));
  const phi = ang(ty, tz), al = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  // the knee goes to the side of the hip→target line that faces the viewer (+z)
  const kz = s => Math.sin(phi + s * al);
  const th = phi + (kz(1) > kz(-1) ? 1 : -1) * al;
  const K = [Math.cos(th) * a, Math.sin(th) * a];
  const sh = ang(ty / Math.hypot(ty, tz) * d - K[0], tz / Math.hypot(ty, tz) * d - K[1]);
  const r0 = ang(E[1] - S[1], E[2] - S[2]), r1 = ang(W[1] - E[1], W[2] - E[2]);
  const rxU = wrap(th - r0), rxL = wrap(sh - r1 - rxU);
  // sideways aim: in-plane angle between the rest hip→ankle line and the hip→target line
  const rest = Math.atan2(W[0] - S[0], -(W[1] - S[1])), want = Math.atan2(T[0] - S[0], Math.max(40e-3, Math.hypot(ty, tz)));
  const rzU = want - rest;
  const lu = lim[chain.upper] || {}, ll = lim[chain.lower] || {};
  return { upper: [clampTo(rxU, lu.rx), 0, clampTo(rzU, lu.rz)], lower: [clampTo(rxL, ll.rx), 0, 0], raw: [[rxU, 0, rzU], [rxL, 0, 0]], err: err0 };
}

/**
 * Arm IK in the body plane: upper arm and forearm turn about z only (rz), the elbow goes to the side of the
 * shoulder→target line that the pole (x, y) points to. Used when the hand works in the plane of the body (a giant
 * pushing himself up out of a hole), where a shortest-arc 3D solve through ~180° would flip its Euler angles.
 */
export function solveInPlane(skel, chain, target, lim = {}) {
  const U = skel.byId[chain.upper], L = skel.byId[chain.lower], P = U.p;
  const S = U.pivot, E = L.pivot, W = chain.endRest;
  const T = P ? invXform(P.world, target) : target;
  const ang = (x, y) => Math.atan2(y, x);
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const a = Math.hypot(E[0] - S[0], E[1] - S[1]), b = Math.hypot(W[0] - E[0], W[1] - E[1]);
  const tx = T[0] - S[0];
  // swing: a target in front of / behind the body plane (hands on the knees) turns the chain's plane about x at the
  // shoulder first (only for a hand below the shoulder)
  const dz = T[2] - S[2], swing = chain.swing && T[1] - S[1] < 0 ? Math.atan2(-dz, -(T[1] - S[1])) : 0;
  const ty = swing ? -Math.hypot(T[1] - S[1], dz) : T[1] - S[1];
  let d = Math.hypot(tx, ty);
  const lo = Math.abs(a - b) + 1e-4, hi = (a + b) * .9995;
  const err0 = Math.max(0, d - hi, lo - d);
  const dd = Math.max(lo, Math.min(hi, d));
  const phi = ang(tx, ty), al = Math.acos(Math.max(-1, Math.min(1, (a * a + dd * dd - b * b) / (2 * a * dd))));
  const pole = chain.pole || [0, -1];
  const side = s => Math.cos(phi + s * al) * pole[0] + Math.sin(phi + s * al) * pole[1];
  const th = phi + (side(1) > side(-1) ? 1 : -1) * al;
  const K = [Math.cos(th) * a, Math.sin(th) * a], Wp = [Math.cos(phi) * dd, Math.sin(phi) * dd];
  const sh = ang(Wp[0] - K[0], Wp[1] - K[1]);
  const r0 = ang(E[0] - S[0], E[1] - S[1]), r1 = ang(W[0] - E[0], W[1] - E[1]);
  const lu = lim[chain.upper] || {}, ll = lim[chain.lower] || {};
  // an angle and its ±2π twins: take the one inside (or nearest) the joint's range, so a raise past ±π stays continuous
  const pick = (x, l) => {
    if (!l) return x;
    const c = [x, x - 2 * Math.PI, x + 2 * Math.PI], out = v => Math.max(0, l[0] - v, v - l[1]);
    return clampTo(c.reduce((a, v) => out(v) < out(a) ? v : a), l);
  };
  const rzU = pick(wrap(th - r0), lu.rz), rzL = pick(wrap(sh - r1 - rzU), ll.rz);
  if (swing) {
    const e = euler(mat3mul(eulerMat(swing, 0, 0), eulerMat(0, 0, rzU)));
    return { upper: [clampTo(e[0], lu.rx), clampTo(e[1], lu.ry), clampTo(e[2], lu.rz)], lower: [0, 0, rzL], raw: [e, [0, 0, rzL]], err: err0 };
  }
  return { upper: [0, 0, rzU], lower: [0, 0, rzL], raw: [[0, 0, wrap(th - r0)], [0, 0, wrap(sh - r1 - rzU)]], err: err0 };
}
