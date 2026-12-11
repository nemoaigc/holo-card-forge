// Climb (?mode=climb, viewer.climb): the giant drags himself out of the art window with his own skeleton.
//
// One rig, one body the whole way (the weighted mesh of rig.js), no frames. The root is keyed as a lean about the
// hips plus a translation; arms and legs are two-bone IK chains (ik.js) whose targets are pinned to the card:
// the window sill, the card face, the ground in front of the card, the knees. IK is blended with FK by a weight
// per chain, angles are clamped to the joint limits (viewer.climb.limits; elbows and knees opened past the ±30°
// sweep, never far enough to tear the mesh), and planted hands and feet keep their attitude (ik.js orient).
//
// The card face is the occluder: whatever is behind the card plane is clipped to the window (main.js), so the
// choreography keeps every part behind the card until it can come forward through the opening — the upper body
// leans out over the sill, the hips stay behind the card plane until they are above the sill, a leg is drawn up
// behind the frame before its knee comes over. At the end the root reaches viewer.giant.out exactly and the
// giant kit (giant.js) takes over with its idle behaviours.
import { Giant } from './giant.js';
import { solve2, solvePlanar, orient, xform, V } from './ik.js';
import { lerp, smooth } from './motion.js';

let C = {};
export function configure(v) { C = v.climb || {}; }

// keyed curves: [[t, value | [x, y, z]], …] through a cubic Hermite (Catmull-Rom tangents, flat at the ends and
// on holds), so a hand slows into its grip and the body never stops dead between keys
function spline(keys, t) {
  const n = keys.length, vec = Array.isArray(keys[0][1]);
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 1;
  while (keys[i][0] < t) i++;
  const [t0, p0] = keys[i - 1], [t1, p1] = keys[i], h = t1 - t0, s = (t - t0) / h;
  const tan = j => {
    if (j <= 0 || j >= n - 1) return null;
    const [ta, pa] = keys[j - 1], [tb, pb] = keys[j + 1], p = keys[j][1];
    return { ta, tb, pa, pb, p };
  };
  const m = (j, k) => {
    const q = tan(j);
    if (!q) return 0;
    const a = vec ? q.pa[k] : q.pa, b = vec ? q.pb[k] : q.pb, p = vec ? q.p[k] : q.p;
    if ((p - a) * (b - p) <= 0) return 0;                    // a turning point or a hold: flat
    return (b - a) / (q.tb - q.ta);
  };
  const h00 = 2 * s * s * s - 3 * s * s + 1, h10 = s * s * s - 2 * s * s + s, h01 = -2 * s * s * s + 3 * s * s, h11 = s * s * s - s * s;
  const one = k => {
    const a = vec ? p0[k] : p0, b = vec ? p1[k] : p1;
    return h00 * a + h10 * h * m(i - 1, k) + h01 * b + h11 * h * m(i, k);
  };
  return vec ? [one(0), one(1), one(2)] : one(0);
}
const ramp = (keys, t) => {        // eased piecewise ramp for weights (no overshoot)
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    return v0 + (v1 - v0) * smooth((t - t0) / (t1 - t0 || 1));
  }
  return keys[keys.length - 1][1];
};

const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const rotX = a => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)];
const rotZ = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0, 0, 0, 1];
const rotXZ = (x, z) => { const a = rotZ(z), b = rotX(x); const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return o; };

export class Climb extends Giant {
  constructor(skel, seed, space, camZ) {
    super(skel, seed, { auto: true });
    this.space = space; this.camZ = camZ;
    this.mode = 'in';
    this.climbT = null;            // seconds into the climb, null when not climbing
    this.ringK = 1;                // 1: the window ring shows the printed card (rest), 0: the body
    this.fadeK = 0;                // summoned-look overlays
    this.debug = {};
    const z0 = skel.byId.root.pivot[2];
    this.H = this.at(C.hip || [485, 1000], z0);    // lean pivot (rest space)
    const id = k => skel.byId[k];
    this.chains = {
      l_arm: { upper: 'l_arm', lower: 'l_fore', end: 'l_fist', pole: [-.5, -.3, -1] },
      r_arm: { upper: 'r_arm', lower: 'r_fore', end: 'r_fist', pole: [.5, -.3, -1] },
      l_leg: { upper: 'l_thigh', lower: 'l_shin', end: 'l_foot', planar: true },
      r_leg: { upper: 'r_thigh', lower: 'r_shin', end: 'r_foot', planar: true },
    };
    for (const ch of Object.values(this.chains)) ch.endRest = Array.from(id(ch.end).pivot);
    this.cp = this.build();
  }

  // art px (X, Y) at card depth z → card-local point that projects head-on onto that art pixel
  at([X, Y], z) {
    const k = (this.camZ - z) / this.camZ;
    return [this.space.x(X) * k, this.space.y(Y) * k, z];
  }

  // ---- the choreography (seconds). Targets: [X, Y, z] art px + card depth; 'g' = on the ground in front
  build() {
    const out = this.out, P = ([X, Y, z]) => this.at([X, Y], z);
    const g = end => {            // the ankle's spot on the ground in front of the card (where it stands at the end)
      const r = this.skel.byId[end].pivot;
      return (dx = 0, dz = 0) => [r[0] + dx, r[1] + (out.ty || 0), r[2] + (out.tz || 0) + dz];
    };
    const gl = g('l_foot'), gr = g('r_foot');
    const T = { reach: .25, grip: 1.4, squeeze: 2.6, palm: 3.2, draw: 3.6, knee: 4.05, ledge: 4.35, stand: 4.95,
      lknee: 5.35, lfoot: 5.7, rfoot: 6.0, crouch: 6.15, rise: 7.15, up: 8.1, end: 8.5, ...(C.times || {}) };
    this.T = T;
    const OUT = [0, out.ty || 0, out.tz || 0];
    return {
      dur: T.end,
      // lean about the hips (rad, top toward the viewer) and the hips' translation (card units). Rules: nothing below
      // the sill may come forward through the card plane, so the hips are drawn back (behind the card) while a knee
      // swings over the sill, and they only come forward once they are above it (standing on the ledge)
      lean: [[0, 0], [T.reach, 0], [T.grip, .16], [2.1, .38], [T.squeeze, .42], [T.palm, .45], [T.draw, .55], [T.knee, .58],
        [T.ledge, .5], [T.stand, .3], [T.lknee, .28], [T.lfoot, .36], [T.rfoot, .5], [T.crouch, .62], [T.rise, .64], [7.7, .3], [T.up, 0]],
      hip: [[0, [0, 0, 0]], [T.reach, [0, 0, 0]], [T.grip, [0, 0, .05]], [2.1, [0, .01, .1]], [T.squeeze, [0, .02, .1]],
        [T.palm, [-.01, .04, .06]], [T.draw, [0, .06, -.1]], [T.knee, [.01, .08, -.11]], [T.ledge, [.03, .13, -.06]],
        [T.stand, [.04, .45, .3]], [T.lknee, [.01, .47, .32]], [T.lfoot, [-.01, .38, .48]], [T.rfoot, [0, .14, .7]],
        [T.crouch, [0, OUT[1] - .45, OUT[2] - .04]], [T.rise, [0, OUT[1] - .43, OUT[2] - .04]], [7.7, [0, OUT[1] - .2, OUT[2] - .02]],
        [T.up, [0, OUT[1] + .01, OUT[2]]], [T.end, OUT]],
      yaw: [[0, 0], [2.0, .04], [3.0, -.05], [T.palm, -.06], [T.knee, .07], [T.stand, -.05], [T.lfoot, .04], [T.rise, 0]],
      roll: [[0, 0], [2.1, .03], [2.8, -.03], [T.palm, .04], [T.knee, -.05], [T.stand, .03], [T.lknee, .05], [T.rfoot, -.02], [T.crouch, 0]],
      ik: {
        // hands: up inside the window, forward over the sill, grip it; the left one then presses on the card face beside
        // the window; standing on the ledge both hold the window's sides; in the crouch and while he stands up, the knees
        l_arm: { w: [[T.reach, 0], [.7, 1], [T.stand + .4, 1], [T.lfoot, 0], [T.rfoot, 0], [T.crouch, 1], [T.rise + .5, 1], [T.up, 0]], to: [
          [.6, P([210, 760, -.22])], [1.0, P([170, 790, .02])], [1.2, P([120, 830, .16])], [T.grip, P([100, 862, .1])],
          [T.squeeze, P([100, 862, .1])], [2.9, P([20, 760, .3])], [T.palm, P([-105, 700, .09])], [T.ledge, P([-105, 700, .09])],
          [T.stand, P([-95, 430, .09])], [T.stand + .4, P([-95, 430, .09])], [T.rfoot, 'knee:l'], [T.up, 'knee:l']] },
        r_arm: { w: [[T.reach + .15, 0], [.85, 1], [T.stand + .4, 1], [T.lfoot, 0], [T.rfoot, 0], [T.crouch, 1], [T.rise + .5, 1], [T.up, 0]], to: [
          [.75, P([860, 760, -.22])], [1.15, P([880, 790, .02])], [1.35, P([900, 830, .16])], [T.grip + .12, P([910, 862, .1])],
          [T.ledge, P([910, 862, .1])], [4.65, P([1000, 640, .3])], [T.stand, P([1105, 440, .09])], [T.stand + .4, P([1105, 440, .09])],
          [T.rfoot, 'knee:r'], [T.up, 'knee:r']] },
        // feet: the right one onto the ledge in front of the text box (after the keyed knee swing), the left one straight
        // down to the ground after its own knee swing, then the right one off the ledge to the ground
        r_leg: { w: [[4.1, 0], [T.ledge, 1], [T.up, 1], [T.end, 0]], to: [
          [T.ledge, P([650, 1290, .2])], [T.lfoot, P([650, 1290, .2])], [5.85, P([690, 1520, .55])], [T.rfoot, gr(.06, -.06)],
          [T.crouch, gr(.07, -.02)], [T.rise, gr(.07, -.02)], [T.end, gr()]] },
        l_leg: { w: [[5.45, 0], [T.lfoot, 1], [T.up, 1], [T.end, 0]], to: [
          [5.45, P([350, 1420, .45])], [T.lfoot, gl(-.03, .02)], [T.crouch, gl(-.07, -.02)], [T.rise, gl(-.07, -.02)], [T.end, gl()]] },
      },
      // FK on top (rad): head, chest, blades; the knee swings over the sill are keyed: the thigh comes forward to hip
      // height with the shin folded behind it, then the shin swings down in front of the frame from above the sill
      fk: {
        'head.rx': [[0, 0], [T.reach, .04], [T.grip, .14], [2.1, -.06], [T.squeeze, -.18], [T.palm, .08], [T.knee, .2], [T.stand, -.1], [T.lfoot, .1], [T.crouch, .22], [T.rise, .16], [7.8, -.04], [T.up, -.08], [T.end, 0]],
        'head.ry': [[0, 0], [1, -.05], [T.grip, .06], [T.squeeze, 0], [3.0, -.12], [T.palm, -.14], [T.knee, .12], [T.stand, -.06], [T.lfoot, .06], [T.crouch, 0]],
        'chest.rx': [[0, 0], [2.1, .05], [T.squeeze, .07], [T.palm, .03], [T.crouch, .06], [T.rise, .06], [T.up, 0]],
        'r_thigh.rx': [[3.0, 0], [3.4, .3], [T.draw, .3], [3.85, -.7], [T.knee, -1.4], [T.ledge, -1.0]],
        'r_shin.rx': [[T.draw, 0], [3.85, 1.4], [T.knee, 1.5], [T.ledge, 1.0]],
        'l_thigh.rx': [[3.0, 0], [3.4, .3], [T.stand, .45], [5.15, -.45], [T.lknee, -1.25], [5.55, -.9]],
        'l_shin.rx': [[T.stand, 0], [5.15, 1.3], [T.lknee, 1.45], [5.55, .8]],
        'l_wing.rz': [[0, 0], [1.6, .12], [T.squeeze, .14], [3.4, .04], [T.crouch, -.04], [T.up, 0]],
        'r_wing.rz': [[0, 0], [1.6, -.12], [T.squeeze, -.14], [3.4, -.04], [T.crouch, .04], [T.up, 0]],
      },
      // planted hands / feet keep a world attitude: [rx, rz] (rad) and weight
      plant: {
        l_fist: { w: [[1.1, 0], [T.grip, 1], [T.squeeze, 1], [2.8, 0], [T.palm, 1], [T.stand + .4, 1], [T.lfoot, 0], [T.crouch, .6], [T.up, 0]], rot: [-.15, -.1] },
        r_fist: { w: [[1.25, 0], [T.grip + .12, 1], [T.ledge, 1], [4.6, 0], [T.stand, 1], [T.stand + .4, 1], [T.lfoot, 0], [T.crouch, .6], [T.up, 0]], rot: [-.15, .1] },
        r_foot: { w: [[4.15, 0], [T.ledge, 1], [T.end, 1]], rot: [0, 0] },
        l_foot: { w: [[5.5, 0], [T.lfoot, 1], [T.end, 1]], rot: [0, 0] },
      },
      breath: [[0, 0], [T.rfoot, 0], [T.crouch, 1], [T.rise, 1], [T.up, .3], [T.end, 0]],
      glow: [[0, 0], [T.reach, .3], [T.squeeze, 1], [T.palm, .5], [T.stand, .8], [T.crouch, .7], [T.rise, .4], [T.up, 1], [T.end, .6]],
      flash: [[0, 0], [T.reach, .2], [T.grip, .4], [T.squeeze, .7], [3.4, .15], [T.stand, 0]],
      cam: [[0, 0], [T.stand, .05], [T.rfoot, .5], [T.rise, .75], [T.end, 1]],
      fade: [[0, 0], [2.0, 0], [3.3, 1]],
      ring: [[0, 1], [.06, 1], [.42, 0]],
      tremor: [[.05, .6, .025], [T.grip - .1, T.squeeze + .2, .06], [T.palm, T.knee, .025], [T.ledge, T.stand, .04], [T.rise + .1, T.up - .2, .03]],
      events: [
        [.15, 'impact', { at: 'window', s: .22, dust: 10 }],
        [T.grip - .05, 'impact', { at: 'l_fist', s: .35, dust: 8 }], [T.grip + .07, 'impact', { at: 'r_fist', s: .35, dust: 8 }],
        [2.2, 'impact', { at: 'window', s: .45, dust: 14, flash: .25 }],
        [T.palm, 'impact', { at: 'l_fist', s: .3, dust: 6 }],
        [T.knee, 'impact', { at: 'window', s: .3, dust: 8 }],
        [T.ledge, 'impact', { at: 'r_foot', s: .5, dust: 12 }],
        [T.lfoot, 'impact', { at: 'l_foot', s: .55, dust: 16 }], [T.rfoot, 'impact', { at: 'r_foot', s: .6, dust: 18 }],
        [T.up + .1, 'impact', { at: 'feet', s: .5, dust: 20, flash: .15, kick: .3 }],
      ],
    };
  }

  // click: play the climb (again from the card)
  poke() { this.start(); }
  toggle() { this.start(); }
  start() {
    this.skel.reset();
    this.acts = []; this.plan = null; this.cp = this.build(); this.climbT = 0; this.mode = 'climb';
    this.fired = new Set();
    this.R.x.set([0, 0, 0, 0, 0, 0, 1]); this.R.v.fill(0);
    for (const s of Object.values(this.s)) { s.x.fill(0); s.v.fill(0); }
    this.camK = 0; this.k = 0;
    this.log.push([+this.t.toFixed(2), 'climb', 1]);
  }

  step(dt) {
    if (this.climbT == null) { super.step(dt); this.ringK = this.mode === 'in' ? 1 : 0; this.fadeK = this.mode === 'in' ? 0 : 1; return; }
    this.t += dt;
    this.climbT += dt;
    const u = this.climbT, A = this.cp;
    this.drive(u);
    // shake / jolt / camera as the giant kit does
    for (const [i, ev] of A.events.entries()) if (!this.fired.has(i) && u >= ev[0]) {
      this.fired.add(i);
      const spec = { kind: ev[1], ...ev[2] };
      this.events.push(spec);
      const ang = this.r() * Math.PI * 2, s = spec.s || 0;
      this.shake.vx += Math.cos(ang) * s * .9; this.shake.vy += Math.sin(ang) * s * .9 - s * .5;
      this.jolt += s * .6;
      if (spec.flash) this.flashKick = Math.max(this.flashKick || 0, spec.flash);
      if (spec.kick) this.fovKick += spec.kick;
    }
    let tremor = 0;
    for (const [t0, t1, amp] of A.tremor) if (u > t0 && u < t1) tremor = Math.max(tremor, amp * Math.sin(Math.PI * (u - t0) / (t1 - t0)));
    this.tremorAmp = lerp(this.tremorAmp, tremor, Math.min(1, dt * 8));
    const sh = this.shake;
    if (this.tremorAmp > 1e-3) { const a = this.tremorAmp; sh.vx += (this.r() * 2 - 1) * a * 6 * dt * 60 * .12; sh.vy += (this.r() * 2 - 1) * a * 6 * dt * 60 * .12; }
    const kk = 700, c = 14;
    sh.vx += (-kk * sh.x - c * sh.vx) * dt; sh.vy += (-kk * sh.y - c * sh.vy) * dt;
    sh.x += sh.vx * dt; sh.y += sh.vy * dt;
    this.flashKick = Math.max(0, (this.flashKick || 0) - dt * 1.6);
    this.glow = lerp(this.glow, ramp(A.glow, u), Math.min(1, dt * 6));
    this.flash = lerp(this.flash, ramp(A.flash, u), Math.min(1, dt * 8));
    this.flashOut = Math.max(this.flash, this.flashKick);
    this.camK = ramp(A.cam, u);
    this.fovKick *= Math.exp(-dt * 4);
    this.jolt *= Math.exp(-dt * 5);
    this.ringK = ramp(A.ring, u);
    this.fadeK = ramp(A.fade, u);
    if (u >= A.dur) this.handover();
  }

  // pose every bone for climb time u
  drive(u) {
    const A = this.cp, sk = this.skel, B = sk.byId, lim = C.limits || {};
    sk.reset();
    // root: lean about the hips + translation
    const lean = spline(A.lean, u), yaw = spline(A.yaw, u), roll = spline(A.roll, u), T = spline(A.hip, u);
    const breath = ramp(A.breath, u), bt = Math.sin(this.t * 2 * Math.PI / 1.5);
    const root = B.root, R = rotXZ(lean, roll), H = this.H, pv = root.pivot;
    const Ry = [Math.cos(yaw), 0, Math.sin(yaw), 0, 1, 0, -Math.sin(yaw), 0, Math.cos(yaw)];
    const RR = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) RR[i * 3 + j] = R[i * 3] * Ry[j] + R[i * 3 + 1] * Ry[3 + j] + R[i * 3 + 2] * Ry[6 + j];
    // Euler of R·Ry for the bone (R = Rz·Ry·Rx convention): recover through ik.euler
    const e = eul(RR);
    root.rx = e[0]; root.ry = e[1]; root.rz = e[2]; root.sc = 1;
    const d = [pv[0] - H[0], pv[1] - H[1], pv[2] - H[2]];
    const Rd = [RR[0] * d[0] + RR[1] * d[1] + RR[2] * d[2], RR[3] * d[0] + RR[4] * d[1] + RR[5] * d[2], RR[6] * d[0] + RR[7] * d[1] + RR[8] * d[2]];
    root.tx = Rd[0] + H[0] - pv[0] + T[0];
    root.ty = Rd[1] + H[1] - pv[1] + T[1] + breath * .01 * bt;
    root.tz = Rd[2] + H[2] - pv[2] + T[2];
    this.P = [root.tx, root.ty, root.tz];
    // FK channels + panting
    for (const key in A.fk) { const [b, ch] = key.split('.'); if (B[b]) B[b][ch] += spline(A.fk[key], u); }
    B.chest.sc = 1 + (.006 + .02 * breath) * bt;
    B.head.rx += .05 * breath * bt;
    for (const [id, sg] of [['l_arm', -1], ['r_arm', 1]]) B[id].rz += sg * .02 * breath * bt;
    sk.update();
    // legs first (the knees are the hands' targets on the way up), then arms
    const errs = {};
    const fkEnd = ch => xform(B[ch.end].p.world, B[ch.end].pivot);
    const knee = side => { const s = B[`${side}_shin`]; const k = xform(s.p.world, s.pivot); return [k[0] + (side === 'l' ? .03 : -.03), k[1] + .1, k[2] + .09]; };
    for (const name of ['r_leg', 'l_leg', 'l_arm', 'r_arm']) {
      const spec = A.ik[name], ch = this.chains[name];
      const w = ramp(spec.w, u);
      if (w <= 1e-4) continue;
      const tgt = this.target(spec.to, u, knee);
      const from = fkEnd(ch);
      const goal = [lerp(from[0], tgt[0], w), lerp(from[1], tgt[1], w), lerp(from[2], tgt[2], w)];
      const s = (ch.planar ? solvePlanar : solve2)(sk, ch, goal, lim);
      const Ub = B[ch.upper], Lb = B[ch.lower];
      [Ub.rx, Ub.ry, Ub.rz] = s.upper; [Lb.rx, Lb.ry, Lb.rz] = s.lower;
      sk.update();
      this.raw = this.raw || {}; this.raw[name] = s.raw.map(e => e.map(v => +v.toFixed(2)));
      errs[name] = +V.len(V.sub(xform(B[ch.end].p.world, B[ch.end].pivot), goal)).toFixed(3);
    }
    // planted hands and feet
    for (const id in A.plant) {
      const p = A.plant[id], w = ramp(p.w, u);
      if (w <= 1e-4) continue;
      const o = orient(B[id], rotXZ(p.rot[0], p.rot[1]), lim[id] || {});
      B[id].rx = lerp(B[id].rx, o[0], w); B[id].ry = lerp(B[id].ry, o[1], w); B[id].rz = lerp(B[id].rz, o[2], w);
    }
    sk.update();
    this.debug = { u: +u.toFixed(2), errs, raw: this.raw };
  }

  // a target track's value at u: points, or 'knee:l' (live, from the solved legs); between a point and a knee the
  // blend follows the knee as it moves
  target(keys, u, knee) {
    const pt = v => typeof v === 'string' ? knee(v.split(':')[1]) : v;
    if (u <= keys[0][0]) return pt(keys[0][1]);
    let i = 1;
    while (i < keys.length && keys[i][0] < u) i++;
    if (i >= keys.length) return pt(keys[keys.length - 1][1]);
    const live = keys.some(k => typeof k[1] === 'string');
    if (!live) return spline(keys, u);
    const [t0, a] = keys[i - 1], [t1, b] = keys[i], s = smooth((u - t0) / (t1 - t0));
    const A = pt(a), Bp = pt(b);
    if (typeof a !== 'string' && typeof b !== 'string') return spline(keys.filter(k => typeof k[1] !== 'string'), u);
    return [lerp(A[0], Bp[0], s), lerp(A[1], Bp[1], s), lerp(A[2], Bp[2], s)];
  }

  // end of the climb: the giant kit carries on from his standing pose in front of the card
  handover() {
    this.climbT = null;
    this.mode = 'out';
    const o = this.out;
    this.R.x.set([0, 0, 0, o.tx || 0, o.ty || 0, o.tz || 0, o.sc ?? 1]); this.R.v.fill(0);
    for (const b of this.skel.bones) {
      const s = this.s[b.id]; if (!s || b.id === 'root') continue;
      s.x.set([b.rx, b.ry, b.rz, 0, 0, 0]); s.v.fill(0);
    }
    this.k = 1; this.camK = 1; this.ringK = 0; this.fadeK = 1;
    this.nextAct = this.t + 1.2 + this.r() * .8;
    this.log.push([+this.t.toFixed(2), 'idle', 1]);
  }
}

function eul(r) {
  const ry = Math.asin(Math.max(-1, Math.min(1, -r[6])));
  return [Math.atan2(r[7], r[8]), ry, Math.atan2(r[3], r[0])];
}
export { I3 };
