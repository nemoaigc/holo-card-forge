// Climb (?mode=climb, viewer.climb): the card is laid flat on the table and the giant hauls himself up out of the
// art window as out of a hole in the ground, with his own skeleton.
//
// Why flat: with the card upright, climbing out is a motion toward the camera, and a planar body can only turn in
// its own plane. Lying the card down turns that motion into the planes' own vertical: the body planes stand upright
// on the card (main.js giantBox, rx 90°) and rise through the hole; arms push down on the card beside the hole in
// the plane of the body. Only the knee and the steps onto the card come toward the viewer, seen from above.
//
// One rig, one body (the weighted mesh of rig.js). The root is keyed (rise, roll, lean, forward); arms are 3D
// two-bone IK, legs sagittal two-bone IK (ik.js), targets pinned to the card: the strips beside the hole, the
// hole's front lip, the card in front of it, the knees. Joint limits from viewer.climb.limits. Arms swing far out
// from under the shoulder pads, so in this mode the torso and arm layers weigh by their own fields
// (viewer.climb.fields, main.js) and the torso drops the forearm bits painted into it (viewer.climb.erase).
//
// Occlusion is main.js's window clip: below the card plane only what is seen through the hole shows, cut hard
// with a ~1.5 px ramp, and darkened with depth (shade). Sequence: the card tips back while the body in the window
// sinks into the dark (then, unseen, the box turns upright under the hole), light and dust rise, a hand and then
// the other slap down beside the hole, the arms push, the crown and head come up, the shoulders jam and wriggle
// through, a knee comes onto the lip, the other foot steps onto the card, he crouches and pants, pushes up on his
// knees, stands; the giant kit (giant.js) then carries on with its idle behaviours, standing on the flat card.
import { Giant } from './giant.js';
import { solveInPlane, solvePlanar, orient, xform, invXform, V } from './ik.js';
import { lerp, smooth } from './motion.js';

let C = {};
export function configure(v) { C = v.climb || {}; }

// keyed curves: [[t, value | [x, y, z]], …] through a cubic Hermite (Catmull-Rom tangents, flat at the ends and on
// holds), so a hand slows into its grip and the body never stops dead between keys
function spline(keys, t) {
  const n = keys.length, vec = Array.isArray(keys[0][1]);
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 1;
  while (keys[i][0] < t) i++;
  const [t0, p0] = keys[i - 1], [t1, p1] = keys[i], h = t1 - t0, s = (t - t0) / h;
  const m = (j, k) => {
    if (j <= 0 || j >= n - 1) return 0;
    const [ta, pa] = keys[j - 1], [tb, pb] = keys[j + 1], q = keys[j][1];
    const a = vec ? pa[k] : pa, b = vec ? pb[k] : pb, p = vec ? q[k] : q;
    if ((p - a) * (b - p) <= 0) return 0;                       // a turning point or a hold: flat
    return (b - a) / (tb - ta);
  };
  const h00 = 2 * s * s * s - 3 * s * s + 1, h10 = s * s * s - 2 * s * s + s, h01 = -2 * s * s * s + 3 * s * s, h11 = s * s * s - s * s;
  const one = k => {
    const a = vec ? p0[k] : p0, b = vec ? p1[k] : p1;
    return h00 * a + h10 * h * m(i - 1, k) + h01 * b + h11 * h * m(i, k);
  };
  return vec ? [one(0), one(1), one(2)] : one(0);
}
const ramp = (keys, t) => {        // eased piecewise ramp (weights, camera): no overshoot
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    const s = smooth((t - t0) / (t1 - t0 || 1));
    const mix = (a, b) => Array.isArray(a) ? a.map((x, k) => x + (b[k] - x) * s)
      : typeof a === 'object' ? Object.fromEntries(Object.keys(a).map(k => [k, mix(a[k], b[k])])) : a + (b - a) * s;
    return mix(v0, v1);
  }
  return keys[keys.length - 1][1];
};
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const clampTo = (x, l) => l ? Math.max(l[0], Math.min(l[1], x)) : x;
const rotXZ = (x, z) => {
  const cx = Math.cos(x), sx = Math.sin(x), cz = Math.cos(z), sz = Math.sin(z);
  return [cz, -sz * cx, sz * sx, sz, cz * cx, -cz * sx, 0, sx, cx];   // Rz · Rx
};

const REST_VIEW = { pitch: 0, dist: 7.3, target: [0, 0, 0], fov: 28 };
const IDENT = { rx: 0, x: 0, y: 0, z: 0 };

export class Climb extends Giant {
  constructor(skel, seed, space) {
    super(skel, seed, { auto: true });
    this.space = space;
    const [L, T, W, H] = space.win;
    this.hole = { L, T, R: L + W, B: T - H };
    const z0 = skel.byId.chest.pivot[2];          // the body plane's depth (root itself rides no plane)
    const y0 = C.plane_y ?? this.hole.B + .3, depth = C.start_depth ?? 1.5;
    // the upright box: giant (x, y up, z toward the viewer) → card (x, −z, y) + (0, y0 + z0, −depth)
    this.RISE = { rx: Math.PI / 2, x: 0, y: y0 + z0, z: -depth };
    this.y0 = y0;
    this.chains = {
      l_arm: { upper: 'l_arm', lower: 'l_fore', end: 'l_fist' },
      r_arm: { upper: 'r_arm', lower: 'r_fore', end: 'r_fist' },
      l_leg: { upper: 'l_thigh', lower: 'l_shin', end: 'l_foot', planar: true },
      r_leg: { upper: 'r_thigh', lower: 'r_shin', end: 'r_foot', planar: true },
    };
    for (const ch of Object.values(this.chains)) ch.endRest = Array.from(skel.byId[ch.end].pivot);
    // standing height: the soles (lowest foot point) on the card
    this.sole = Math.min(...['l_foot', 'r_foot'].map(id => skel.byId[id].pivot[1])) - (C.sole ?? .32);
    this.reset();
  }

  reset() {
    this.phase = 'rest'; this.u = 0;
    this.tilt = 0; this.view = { ...REST_VIEW }; this.box = { ...IDENT }; this.shaft = false;
    this.shade = null; this.ringK = 1; this.fadeK = 0; this.camK = 0; this.debug = {}; this.faceK = 0; this.faceY = 0;
    this.acts = []; this.plan = null; this.mode = 'in';
    this.skel.reset();
  }

  // the stance he ends in (the giant kit's 'out' pose, giant-local): soles on the card, a little in front of the hole
  get out() {
    if (!this.RISE) return {};
    return { ty: -this.RISE.z - this.sole, tz: C.stand_forward ?? .6 };
  }

  // card-local point → giant (box) space of the upright box
  g([x, y, z]) { const b = this.RISE; return [x - b.x, z - b.z, -(y - b.y)]; }

  poke() { this.start(); }
  toggle() { this.start(); }
  start() {
    this.reset();
    this.phase = 'climb'; this.mode = 'climb';
    this.fired = new Set();
    this.R.x.set([0, 0, 0, 0, 0, 0, 1]); this.R.v.fill(0);
    for (const s of Object.values(this.s)) { s.x.fill(0); s.v.fill(0); }
    this.cp = this.build();
    this.log.push([+this.t.toFixed(2), 'climb', 1]);
  }

  // ---- the choreography (seconds from the click)
  build() {
    const h = this.hole, out = this.out, y0 = this.y0;
    const T = { tip: 1.3, swap: 1.05, light: 1.25, peek: 2.9, slapL: 3.2, slapR: 3.6, push: 4.3, jam: 4.55, free: 5.1,
      chest: 5.75, knee: 6.35, over: 6.95, step: 7.45, out2: 7.85, crouch: 8.0, rise: 9.0, up: 10.0, end: 10.4, ...(C.times || {}) };
    this.T = T;
    const sL = h.L - (C.strip ?? .14), sR = h.R + (C.strip ?? .14), lip = h.B - .02;
    const stand = [0, out.ty, out.tz];
    const crouchTy = out.ty - (C.crouch ?? .8);
    return {
      dur: T.end,
      // standing card: the body sinks back and down into the window while the card tips
      sink: { ty: [[0, 0], [.2, .02], [T.swap, -.35]], tz: [[0, 0], [.2, .02], [T.swap, -1.5]] },
      // upright box (giant-local): rise (ty), forward (tz), roll (rz), lean (rx, top toward the viewer)
      root: {
        ty: [[T.swap, -.95], [T.light, -.95], [2.3, .3], [T.peek, .5], [T.slapL, .55], [T.slapR, .6], [4.05, .86], [T.push, 1.02], [T.jam, 1.08],
          [4.75, 1.1], [T.free, 1.32], [T.chest, 1.95], [T.knee, 2.05], [T.over, 2.45], [T.step, crouchTy - .02], [T.out2, crouchTy + .03],
          [T.crouch, crouchTy], [T.rise, crouchTy + .02], [9.55, out.ty - .25], [T.up, out.ty + .015], [T.end, out.ty]],
        tz: [[T.swap, 0], [T.free, 0], [T.chest, .12], [T.knee, .22], [T.over, .45], [T.step, .52], [T.out2, .62], [T.crouch, out.tz - .03], [T.up, out.tz]],
        rz: [[T.swap, 0], [T.slapL, .05], [T.slapR, -.04], [T.push, .02], [4.45, .11], [4.62, -.1], [4.8, .08], [4.95, -.04], [T.free, 0],
          [T.knee, -.05], [T.over, .04], [T.step, -.03], [T.crouch, 0]],
        rx: [[T.swap, 0], [T.peek, -.04], [T.push, .08], [T.free, .04], [T.chest, .1], [T.knee, .18], [T.over, .14], [T.step, .2],
          [T.crouch, .55], [T.rise, .6], [9.5, .25], [T.up, 0]],
      },
      ik: {
        // hands: up the hole, over the lip, slap down on the card strip beside the hole and push; once he kneels they
        // let go, and from the crouch they hold the knees while he stands
        l_arm: { w: [[2.0, 0], [2.6, 1], [T.knee, 1], [T.over, 0], [T.out2, 0], [T.crouch + .2, 1], [T.rise + .3, 1], [T.rise + .75, 0]],
          pole: [-1, -.6], to: [
            [2.6, [h.L + .3, y0, -.5]], [2.95, [h.L + .02, y0, .2]], [3.1, [sL, y0 - .1, .32]], [T.slapL, [sL, y0 - .1, .16]],
            [T.knee, [sL, y0 - .1, .16]], [T.crouch + .2, 'knee:l'], [T.up, 'knee:l']] },
        r_arm: { w: [[2.35, 0], [2.95, 1], [T.knee, 1], [T.over, 0], [T.out2, 0], [T.crouch + .2, 1], [T.rise + .3, 1], [T.rise + .75, 0]],
          pole: [1, -.6], to: [
            [2.95, [h.R - .3, y0, -.5]], [3.35, [h.R - .02, y0, .2]], [3.5, [sR, y0 - .1, .32]], [T.slapR, [sR, y0 - .1, .16]],
            [T.knee, [sR, y0 - .1, .16]], [T.crouch + .2, 'knee:r'], [T.up, 'knee:r']] },
        // left foot: up out of the hole and onto the card in front; right foot (the kneeling leg's): out once he is up
        l_leg: { w: [[T.over - .1, 0], [T.over + .15, 1], [T.end, 1]], to: [
          [T.over + .15, [-.16, y0 - .02, -.05]], [7.2, [-.18, y0 - .2, .42]], [T.step, [-.2, -.98, .14]],
          [T.end, 'stand:l']] },
        r_leg: { w: [[T.step - .05, 0], [T.step + .15, 1], [T.end, 1]], to: [
          [T.step + .15, [.16, lip - .08, .12]], [7.65, [.18, lip - .25, .4]], [T.out2, [.2, -.95, .14]], [T.end, 'stand:r']] },
      },
      // the kneeling leg: the knee comes up over the lip and settles on it (thigh aimed at a card point), the shin
      // hanging into the hole behind it
      kneel: { side: 'r', w: [[T.chest, 0], [T.knee, 1], [T.step, 1], [T.step + .15, 0]], to: [
        [T.chest, [.14, y0 - .05, -.2]], [6.1, [.15, h.B + .02, .16]], [T.knee, [.15, lip - .04, .1]], [T.step, [.15, lip - .04, .1]]] },
      fk: {
        'head.rx': [[T.swap, 0], [T.peek, -.25], [T.slapR, -.12], [T.push, .05], [T.jam, -.08], [T.free, .1], [T.chest, -.1], [T.knee, .18],
          [T.step, .22], [T.crouch, .26], [T.rise, .2], [9.6, -.05], [T.up, -.1], [T.end, 0]],
        'head.ry': [[T.swap, 0], [T.slapL, -.15], [T.slapR, .15], [T.push, 0], [4.5, -.08], [4.8, .08], [T.free, 0], [T.knee, -.1], [T.step, .08], [T.crouch, 0]],
        'chest.rx': [[T.swap, 0], [T.push, .06], [T.free, .02], [T.crouch, .08], [T.rise, .08], [T.up, 0]],
        'l_wing.rz': [[T.swap, 0], [T.push, -.12], [T.jam, -.15], [T.free, -.05], [T.crouch, .04], [T.up, 0]],
        'r_wing.rz': [[T.swap, 0], [T.push, .12], [T.jam, .15], [T.free, .05], [T.crouch, -.04], [T.up, 0]],
        // arms while still deep: reaching up the shaft
        'l_arm.rz': [[1.4, 0], [2.4, -1.6], [T.knee, -1.6], [T.over, -.3], [7.6, 0]], 'r_arm.rz': [[1.6, 0], [2.7, 1.6], [T.knee, 1.6], [T.over, .3], [7.6, 0]],
      },
      // planted hands and feet keep a world attitude (giant space): [rx, rz]
      plant: {
        l_fist: { w: [[3.0, 0], [T.slapL, 1], [T.knee, 1], [T.over, 0], [T.crouch + .2, .5], [T.up, 0]], rot: [0, -.8] },
        r_fist: { w: [[3.4, 0], [T.slapR, 1], [T.knee, 1], [T.over, 0], [T.crouch + .2, .5], [T.up, 0]], rot: [0, .8] },
        l_foot: { w: [[7.2, 0], [T.step, 1], [T.end, 1]], rot: [0, 0] },
        r_foot: { w: [[7.6, 0], [T.out2, 1], [T.end, 1]], rot: [0, 0] },
      },
      tilt: [[0, 0], [.15, 0], [T.tip, (C.tilt ?? 76) * Math.PI / 180]],
      view: [[0, REST_VIEW], [.15, REST_VIEW],
        [T.tip, { pitch: 33, dist: 7.8, target: [0, -.1, .1], fov: 28 }],
        [T.peek, { pitch: 32, dist: 7.4, target: [0, y0, .35], fov: 28 }],
        [T.chest, { pitch: 28, dist: 8.2, target: [0, y0 - .1, 1.0], fov: 28 }],
        [T.crouch, { pitch: 24, dist: 8.8, target: [0, -.6, 1.0], fov: 28 }],
        [T.up, { pitch: 18, dist: 9.4, target: [0, -.7, 1.6], fov: 28 }],
        [T.end + .8, { pitch: 16, dist: 9.4, target: [0, -.7, 1.65], fov: 28 }]],
      // standing card: the window goes dark (all below the card plane), then the hole's own depth shading
      dark: [[0, 0], [.2, 0], [T.swap - .1, 1]],
      breath: [[0, 0], [T.step, 0], [T.crouch, 1], [T.rise, 1], [T.up, .3], [T.end, 0]],
      glow: [[0, 0], [T.light, .6], [T.peek, 1], [T.slapR, .6], [T.jam, 1], [T.free, .5], [T.crouch, .7], [T.rise, .4], [T.up, 1], [T.end, .6]],
      flash: [[0, 0], [T.swap, 0], [T.light + .3, .9], [2.4, .35], [T.peek, .15], [T.jam, .3], [T.free, 0]],
      fade: [[0, 0], [T.swap, 0], [T.swap + .01, 1]],
      ring: [[0, 1], [.06, 1], [.4, 0]],
      tremor: [[T.light, 2.4, .02], [T.push, T.free, .05], [T.rise + .1, T.up - .2, .025]],
      events: [
        [T.light + .1, 'impact', { at: 'rim', s: .12, dust: 26, flash: .3 }],
        [T.slapL, 'impact', { at: 'l_fist', s: .45, dust: 12 }], [T.slapR, 'impact', { at: 'r_fist', s: .5, dust: 12 }],
        [4.45, 'impact', { at: 'rim', s: .3, dust: 10 }], [4.8, 'impact', { at: 'rim', s: .3, dust: 10 }],
        [T.knee, 'impact', { at: 'r_shin_k', s: .45, dust: 10 }],
        [T.step, 'impact', { at: 'l_foot', s: .5, dust: 14 }], [T.out2, 'impact', { at: 'r_foot', s: .45, dust: 12 }],
        [T.up + .05, 'impact', { at: 'feet', s: .45, dust: 18, flash: .12, kick: .25 }],
      ],
    };
  }

  step(dt) {
    if (this.phase !== 'climb') {
      if (this.phase === 'out') {
        super.step(dt);
        this.ringK = 0; this.fadeK = 1;
        const A = this.cp;                                         // camera settles to its interactive angle
        this.u += dt; this.view = ramp(A.view, this.u);
        this.faceK = Math.min(1, (this.faceK || 0) + dt / 1.2);           // turn toward the viewer, eased in
        this.faceY = this.y0 - this.R.x[5];                                  // card y of his body plane
      } else { this.t += dt; this.ringK = 1; }
      return;
    }
    this.t += dt; this.u += dt;
    const u = this.u, A = this.cp;
    this.drive(u);
    for (const [i, ev] of A.events.entries()) if (!this.fired.has(i) && u >= ev[0]) {
      this.fired.add(i);
      const spec = { kind: ev[1], ...ev[2] };
      if (spec.at === 'r_shin_k') { delete spec.at; spec.card = A.kneel.to.at(-1)[1]; }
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
    sh.vx += (-700 * sh.x - 14 * sh.vx) * dt; sh.vy += (-700 * sh.y - 14 * sh.vy) * dt;
    sh.x += sh.vx * dt; sh.y += sh.vy * dt;
    this.flashKick = Math.max(0, (this.flashKick || 0) - dt * 1.6);
    this.glow = lerp(this.glow, ramp(A.glow, u), Math.min(1, dt * 6));
    this.flash = lerp(this.flash, ramp(A.flash, u), Math.min(1, dt * 8));
    this.flashOut = Math.max(this.flash, this.flashKick);
    this.fovKick *= Math.exp(-dt * 4);
    this.jolt *= Math.exp(-dt * 5);
    this.tilt = ramp(A.tilt, u);
    this.view = ramp(A.view, u);
    this.ringK = ramp(A.ring, u);
    this.fadeK = ramp(A.fade, u);
    if (u >= A.dur) this.handover();
  }

  drive(u) {
    const A = this.cp, sk = this.skel, B = sk.byId, lim = C.limits || {};
    sk.reset();
    const root = B.root;
    if (u < A.dur && u < this.T.swap) {
      // standing card: sink back into the window and go dark
      this.box = { ...IDENT }; this.shaft = false;
      root.ty = spline(A.sink.ty, u); root.tz = spline(A.sink.tz, u);
      const d = ramp(A.dark, u);
      this.shade = d > 0 ? [1 - .97 * d, 0, .02] : null;
      B.l_arm.rz = -.3 * smooth(u / this.T.swap); B.r_arm.rz = .3 * smooth(u / this.T.swap);
      sk.update();
      this.P = [root.tx, root.ty, root.tz];
      this.debug = { u: +u.toFixed(2), phase: 'sink' };
      return;
    }
    this.box = { ...this.RISE }; this.shaft = true;
    this.shade = [C.shade ?? .05, .25, 2.6];
    const breath = ramp(A.breath, u), bt = Math.sin(this.t * 2 * Math.PI / 1.5);
    root.ty = spline(A.root.ty, u) + breath * .012 * bt;
    root.tz = spline(A.root.tz, u); root.rz = spline(A.root.rz, u); root.rx = spline(A.root.rx, u);
    this.P = [root.tx, root.ty, root.tz];
    for (const key in A.fk) { const [b, ch] = key.split('.'); if (B[b]) B[b][ch] += spline(A.fk[key], u); }
    B.chest.sc = 1 + (.006 + .022 * breath) * bt;
    B.head.rx += .05 * breath * bt;
    sk.update();
    const errs = {};
    // the kneeling knee: the thigh aims its knee at a card point, the shin hangs straight down behind it
    const kn = A.kneel, kw = ramp(kn.w, u);
    if (kw > 1e-4) {
      const th = B[`${kn.side}_thigh`], shin = B[`${kn.side}_shin`];
      const tgt = this.g(spline(kn.to, u));
      const P = invXform(th.p.world, tgt);
      const a = Math.atan2(P[2] - th.pivot[2], P[1] - th.pivot[1]), r0 = Math.atan2(shin.pivot[2] - th.pivot[2], shin.pivot[1] - th.pivot[1]);
      const rx = clampTo(wrap(a - r0), lim[th.id]?.rx);
      th.rx = lerp(th.rx, rx, kw);
      shin.rx = lerp(shin.rx, clampTo(-th.rx - (B.root.rx || 0) + .15, lim[shin.id]?.rx), kw);
      sk.update();
    }
    const knee = side => {
      const s = B[`${side}_shin`], k = xform(s.p.world, s.pivot);
      return [k[0] + (side === 'l' ? .05 : -.05), k[1] + .17, k[2] + .06];     // giant space, just above the knee cap
    };
    const standAt = side => {               // the final stance's ankle (giant space), rest pose under the out root
      const f = B[`${side}_foot`].pivot, o = this.out;
      return [f[0], f[1] + o.ty, f[2] + o.tz];
    };
    for (const name of ['l_leg', 'r_leg', 'l_arm', 'r_arm']) {
      const spec = A.ik[name], ch = this.chains[name];
      const w = ramp(spec.w, u);
      if (w <= 1e-4) continue;
      const tgt = this.target(spec.to, u, knee, standAt);
      const from = xform(B[ch.end].p.world, B[ch.end].pivot);
      const goal = [lerp(from[0], tgt[0], w), lerp(from[1], tgt[1], w), lerp(from[2], tgt[2], w)];
      const s = (ch.planar ? solvePlanar : solveInPlane)(sk, { ...ch, pole: spec.pole || ch.pole, swing: u > this.T.over }, goal, lim);
      const Ub = B[ch.upper], Lb = B[ch.lower];
      [Ub.rx, Ub.ry, Ub.rz] = s.upper; [Lb.rx, Lb.ry, Lb.rz] = s.lower;
      sk.update();
      errs[name] = +V.len(V.sub(xform(B[ch.end].p.world, B[ch.end].pivot), goal)).toFixed(3);
    }
    for (const id in A.plant) {
      const p = A.plant[id], w = ramp(p.w, u);
      if (w <= 1e-4) continue;
      const o = orient(B[id], rotXZ(p.rot[0], p.rot[1]), lim[id] || {});
      B[id].rx = lerp(B[id].rx, o[0], w); B[id].ry = lerp(B[id].ry, o[1], w); B[id].rz = lerp(B[id].rz, o[2], w);
    }
    sk.update();
    this.debug = { u: +u.toFixed(2), phase: 'rise', errs };
  }

  // a target track's value at u (giant space): card points [x, y, z], 'knee:l' / 'stand:l' live points
  target(keys, u, knee, standAt) {
    const pt = v => typeof v === 'string' ? (v.startsWith('knee') ? knee(v.slice(-1)) : standAt(v.slice(-1))) : this.g(v);
    let i = 1;
    while (i < keys.length && keys[i][0] < u) i++;
    if (u <= keys[0][0]) return pt(keys[0][1]);
    if (i >= keys.length) return pt(keys[keys.length - 1][1]);
    const [t0, a] = keys[i - 1], [t1, b] = keys[i];
    if (typeof a !== 'string' && typeof b !== 'string') {
      const run = []; let j = i - 1;
      while (j > 0 && typeof keys[j - 1][1] !== 'string') j--;
      for (let k = j; k < keys.length && typeof keys[k][1] !== 'string'; k++) run.push(keys[k]);
      return this.g(spline(run, u));
    }
    const s = smooth((u - t0) / (t1 - t0)), P = pt(a), Q = pt(b);
    return [lerp(P[0], Q[0], s), lerp(P[1], Q[1], s), lerp(P[2], Q[2], s)];
  }

  // the giant kit carries on from his stance on the card
  handover() {
    this.phase = 'out'; this.mode = 'out';
    const o = this.out;
    this.R.x.set([0, 0, 0, 0, o.ty, o.tz, 1]); this.R.v.fill(0);
    for (const b of this.skel.bones) {
      const s = this.s[b.id]; if (!s || b.id === 'root') continue;
      s.x.set([b.rx, b.ry, b.rz, 0, 0, 0]); s.v.fill(0);
    }
    this.k = 1; this.camK = 1;
    this.nextAct = this.t + 1.2 + this.r() * .8;
    this.log.push([+this.t.toFixed(2), 'idle', 1]);
  }
}
