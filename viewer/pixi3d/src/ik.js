// In-plane two-bone IK for the flat-part rig (rig.js Skeleton): upper arm + forearm, thigh + shin.
//
// Parts are painted planes, so a joint only ever turns about the plane's normal (rz): a limb swung toward the viewer
// would turn its plane edge-on and read as paper. A target in front of / behind the body plane is met by sliding the
// limb's planes forward / back in parallel (tz, within `shift`), never by tilting them.
//
// A bone's local transform is T(pivot + t) · R · T(−pivot) in its parent's rest space (every pivot is a rest-pose
// point). The target (giant space) goes through the inverse of the parent's world transform; the elbow / knee is
// placed with the law of cosines on the side of the shoulder→target line the pole points to; angles are clamped to
// the joint limits.

// apply an affine {r (3×3 row-major), t}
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
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const clampTo = (x, l) => l ? Math.max(l[0], Math.min(l[1], x)) : x;
// an angle and its ±2π twins: take the one inside (or nearest) the joint's range, so a raise past ±π stays continuous
function pick(x, l) {
  if (!l) return x;
  const c = [x, x - 2 * Math.PI, x + 2 * Math.PI], out = v => Math.max(0, l[0] - v, v - l[1]);
  return clampTo(c.reduce((a, v) => out(v) < out(a) ? v : a), l);
}

/**
 * chain: { upper, lower, endRest: effector's rest point, pole: [x, y] the elbow / knee bends toward, shift: max
 * parallel offset along the plane normal }. target: giant space [x, y, z]. lim: { bone: { rz } } joint limits.
 * skel must be updated for the parent of `upper`. Returns { upper: rz, lower: rz, tz: parallel offset for each of the
 * two bones, err: distance out of reach in the plane }.
 */
export function solveInPlane(skel, chain, target, lim = {}) {
  const U = skel.byId[chain.upper], L = skel.byId[chain.lower], P = U.p;
  const S = U.pivot, E = L.pivot, W = chain.endRest;
  const T = P ? invXform(P.world, target) : target;
  const a = Math.hypot(E[0] - S[0], E[1] - S[1]), b = Math.hypot(W[0] - E[0], W[1] - E[1]);
  const tx = T[0] - S[0], ty = T[1] - S[1], d = Math.hypot(tx, ty);
  const lo = Math.abs(a - b) + 1e-4, hi = (a + b) * .9995, dd = Math.max(lo, Math.min(hi, d));
  const phi = Math.atan2(ty, tx), al = Math.acos(Math.max(-1, Math.min(1, (a * a + dd * dd - b * b) / (2 * a * dd))));
  const pole = chain.pole || [0, -1];
  const side = s => Math.cos(phi + s * al) * pole[0] + Math.sin(phi + s * al) * pole[1];
  const th = phi + (side(1) > side(-1) ? 1 : -1) * al;
  const sh = Math.atan2(Math.sin(phi) * dd - Math.sin(th) * a, Math.cos(phi) * dd - Math.cos(th) * a);
  const r0 = Math.atan2(E[1] - S[1], E[0] - S[0]), r1 = Math.atan2(W[1] - E[1], W[0] - E[0]);
  const upper = pick(wrap(th - r0), lim[chain.upper]?.rz);
  const lower = pick(wrap(sh - r1 - upper), lim[chain.lower]?.rz);
  const m = chain.shift ?? .2;
  return { upper, lower, tz: Math.max(-m, Math.min(m, T[2] - W[2])) / 2, err: Math.abs(d - dd) };
}

// in-plane angle of a bone's world frame
export const angleOf = M => Math.atan2(M.r[3], M.r[0]);
/** Local rz that gives a bone the in-plane world angle `want`, clamped: a planted hand or foot keeps its attitude. */
export const level = (bone, want, lim) => clampTo(wrap(want - (bone.p ? angleOf(bone.p.world) : 0)), lim?.rz);
