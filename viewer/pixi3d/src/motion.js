// Behaviour for the multi-plane dragon: whole-body 3D flight + wingbeats + a small head/neck.
//
// The torso is one rigid piece. Tail (2 segments), hind leg (thigh / shin / foot), front arm (upper arm / forearm)
// and the lower jaw are rigid cutout segments with overlap caps (pipeline/rig_parts.py), so they swing in the card
// plane only, within the angles where no cap edge or gap shows (LIMB, from the ±30° sweep). Most of the life comes
// from the body moving in 3D: a flight controller chases random waypoints through
// a second-order spring, and the dragon's attitude is derived from its own velocity and acceleration — it pitches
// up when climbing, banks into turns, glides with raised wings when it dives, turns a little toward the viewer.
// Behaviours (hover, circle, dive, swoop, drift, approach) pick their waypoints, timing and intensity at random and
// blend through the same spring, so nothing repeats and nothing pops. Wings run on one continuous oscillator whose
// rate and amplitude follow the flight state; the head looks around on its own clock. Limbs add idle sway, follow the
// flight (tail counters pitch, legs tuck in a glide) and random overlays: tail swish, leg kick, claw grab, roar
// with the jaw open.

const CH = ['rx', 'ry', 'rz', 'tx', 'ty', 'tz'];
const DEG = Math.PI / 180;

// spring frequency (Hz) and damping ratio per bone; drag: follow-through gain on the parent's angular velocity
const SPRING = {
  neck1: [2.2, .7], neck2: [2.6, .6], head: [3.2, .55], jaw: [6, .6],
  l_arm: [3.2, .55], l_fore: [3.4, .5, .04], l_up: [3.2, .45, .05], l_up2: [3, .42, .06], l_mid: [3, .45, .05], l_low: [3, .45, .06],
  r_arm: [3.2, .55], r_fore: [3.4, .5, .04], r_up: [3.2, .45, .05], r_up2: [3, .42, .06], r_mid: [3, .45, .05], r_low: [3, .45, .06],
  tail1: [2.2, .5], tail2: [2, .4, .15], leg_b: [3, .6], leg_b2: [3.2, .55, .08], foot_b: [3.6, .5, .1],
  arm1: [3, .6], arm2: [3.4, .5, .1],
};
// in-plane limits (rad) of the cutout segments: past these the cap edges / gaps show (see rig_parts sweep)
const LIMB = { tail1: [-.17, .17], tail2: [-.26, .26], leg_b: [-.12, .12], leg_b2: [-.17, .17], foot_b: [-.26, .26],
  arm1: [-.14, .07], arm2: [-.12, .26], jaw: [-.15, .02] };

// attitude limits (rad). Yaw stays small so the wings never turn edge-on.
const LIM = { yaw: 15 * DEG, pitch: 16 * DEG, bank: 18 * DEG };
// hover position in front of the card (world units; card width = 2)
const HOME = [0, .16, .95];

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// smooth value noise, a few octaves
function noise1(seed) {
  const r = rng(seed), T = new Float32Array(256).map(() => r() * 2 - 1);
  const at = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return T[i & 255] * (1 - u) + T[(i + 1) & 255] * u; };
  return x => at(x) * .6 + at(x * 2.1 + 17) * .28 + at(x * 4.3 + 41) * .12;
}

const clamp = (x, a) => Math.max(-a, Math.min(a, x));
const clampTo = (x, [lo, hi]) => Math.max(lo, Math.min(hi, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

// ---- behaviours: build(r, A, home) → { legs: [{ to: [x,y,z], dur, hz, flap, glide, face }], overlay?, glow?, shake? }
// hz: spring rate of the flight controller on this leg; flap: wingbeat effort 0..1.5; glide: 0..1 (wings held up);
// face: 0..1 turn toward the viewer. Positions are offsets from HOME.
const BEHAVIOURS = {
  hover(r, A) {
    const p = [(r() * 2 - 1) * .08, (r() * 2 - 1) * .05, (r() * 2 - 1) * .08];
    return { legs: [{ to: p, dur: 1.8 + r() * 2.2, hz: .5, flap: .8 + r() * .2, face: r() * .6 }] };
  },
  circle(r, A) {
    const n = 3 + Math.floor(r() * 3), dir = r() < .5 ? 1 : -1, rx = (.22 + r() * .12) * A, rz = (.22 + r() * .14) * A;
    const a0 = r() * Math.PI * 2, legs = [];
    for (let i = 1; i <= n; i++) {
      const a = a0 + dir * i * (Math.PI * 2 / (n + .5));
      legs.push({ to: [Math.cos(a) * rx, Math.sin(a * 2) * .05 * A, Math.sin(a) * rz], dur: .9 + r() * .5, hz: .75, flap: .9 + r() * .3, face: .2 });
    }
    legs.push({ to: [0, 0, 0], dur: 1.2, hz: .6, flap: .8, face: .4 });
    return { legs };
  },
  dive(r, A) {
    const s = r() < .5 ? -1 : 1;
    return { legs: [
      { to: [s * .06, .16 * A, -.12], dur: .9 + r() * .3, hz: .8, flap: 1.35 },            // climb hard
      { to: [s * .14, -.3 * A, .35 * A], dur: .8 + r() * .2, hz: 1.1, flap: .15, glide: 1 }, // fold up and drop at the viewer
      { to: [-s * .05, .05, .12], dur: 1.1, hz: .8, flap: 1.3 },                           // pull out with big beats
    ], glow: [[1.7, .5], [2.4, 0]] };
  },
  swoop(r, A) {
    const s = r() < .5 ? -1 : 1;
    return { legs: [
      { to: [s * .3 * A, -.06, .1], dur: 1 + r() * .4, hz: .7, flap: .9, glide: .4 },
      { to: [-s * .25 * A, .06, .3 * A], dur: 1.2 + r() * .4, hz: .7, flap: 1.1, face: .5 },
      { to: [0, 0, 0], dur: 1.2, hz: .6, flap: .9 },
    ] };
  },
  drift(r, A) {
    const s = r() < .5 ? -1 : 1;
    return { legs: [
      { to: [s * .22 * A, .04, -.05], dur: 1.6 + r() * .8, hz: .45, flap: .25, glide: .8 },
      { to: [s * .1, -.02, .05], dur: 1.2, hz: .5, flap: 1 },
    ] };
  },
  approach(r, A) {
    return { legs: [
      { to: [-.04, .02, .42 * A], dur: 1.1, hz: .7, flap: 1.1, face: 1 },
      { to: [-.04, .04, .46 * A], dur: 1.6 + r() * .8, hz: .6, flap: .85, face: 1, roar: true },
      { to: [0, 0, .05], dur: 1.2, hz: .55, flap: .9, face: .3 },
    ] };
  },
};
const WEIGHTS = { hover: 2, circle: 3, dive: 2, swoop: 2.5, drift: 1.5, approach: 1.5 };

// overlays: head / neck only, small, never the body
const OVERLAYS = {
  roar(r, A) {
    const s = .35 + r() * .15, h = s + .16, e = h + .6 + r() * .5, d = e + .8;
    return { dur: d, keys: {
      'neck1.rx': [[0, 0], [s, -.03 * A], [h, .05 * A], [e, .04 * A], [d, 0]],
      'neck2.rx': [[0, 0], [s, -.03 * A], [h, .05 * A], [e, .04 * A], [d, 0]],
      'head.rz': [[0, 0], [s, -.04 * A], [h, .08 * A], [e, .06 * A], [d, 0]],
      'head.rx': [[0, 0], [h, .05 * A], [e, .04 * A], [d, 0]],
      'jaw.rz': [[0, 0], [s, .01], [h, -.13 * A], [e, -.11 * A], [d, 0]],
    }, glow: [[0, 0], [s, .2], [h, 1], [e, .8], [d, 0]], tremor: [h, e, .012 * A], shake: [[h, .45 * A]] };
  },
  swish(r, A) {
    const dir = r() < .5 ? 1 : -1, w = .35 + r() * .2, s = w + .25 + r() * .1, d = s + 1.1 + r() * .5;
    return { dur: d, keys: {
      'tail1.rz': [[0, 0], [w, .1 * dir * A], [s, -.17 * dir * A], [s + .45, .05 * dir * A], [d, 0]],
      'tail2.rz': [[0, 0], [w, -.05 * dir * A], [s, .1 * dir * A], [s + .5, -.12 * dir * A], [d, 0]],
    } };
  },
  kick(r, A) {
    const w = .3 + r() * .15, s = w + .18, d = s + .9 + r() * .4;
    return { dur: d, keys: {
      'leg_b.rz': [[0, 0], [w, .06 * A], [s, -.09 * A], [d, 0]],
      'leg_b2.rz': [[0, 0], [w, .1 * A], [s, -.15 * A], [s + .3, -.08 * A], [d, 0]],
      'foot_b.rz': [[0, 0], [w, .15 * A], [s, -.22 * A], [s + .35, -.05 * A], [d, 0]],
    }, shake: [[s, .12 * A]] };
  },
  grab(r, A) {
    const w = .3 + r() * .1, s = w + .14, d = s + .9 + r() * .4;
    return { dur: d, keys: {
      'arm1.rz': [[0, 0], [w, .06 * A], [s, -.12 * A], [s + .35, -.06 * A], [d, 0]],
      'arm2.rz': [[0, 0], [w, -.1 * A], [s, .22 * A], [s + .4, .1 * A], [d, 0]],
      'head.rx': [[0, 0], [s, .03 * A], [d, 0]],
    }, shake: [[s, .18 * A]] };
  },
  look(r, A) {
    const yaw = (r() * 2 - 1) * .2 * A, pitch = (r() * 2 - 1) * .08 * A, m = .25 + r() * .15, hold = .8 + r() * 1.4;
    return { dur: m + hold + .7, keys: {
      'neck2.ry': [[0, 0], [m, yaw * .35], [m + hold, yaw * .3], [m + hold + .7, 0]],
      'head.ry': [[0, 0], [m, yaw], [m + hold, yaw * .9], [m + hold + .7, 0]],
      'head.rx': [[0, 0], [m, pitch], [m + hold, pitch], [m + hold + .7, 0]],
    } };
  },
};

function track(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (t <= t1) { const [t0, v0] = keys[i - 1]; return v0 + (v1 - v0) * smooth((t - t0) / (t1 - t0 || 1)); }
  }
  return keys[keys.length - 1][1];
}

export class Motion {
  constructor(skel, seed = 1, opts = {}) {
    this.skel = skel;
    this.r = rng(seed);
    this.t = 0;
    this.glow = 0;
    this.flash = 0;                  // summon light burst, 0..1 (read by main.js)
    this.shake = { x: 0, y: 0, vx: 0, vy: 0 };
    this.pointer = null;
    this.external = null;            // optional driver (Spine) for in-plane channels
    this.noise = CH.map((_, i) => noise1(seed * 7 + i));
    this.s = {};
    for (const b of skel.bones) {
      const [f, z, drag = 0] = SPRING[b.id] || [3, .6];
      this.s[b.id] = { w: 2 * Math.PI * f, z, drag, x: new Float32Array(6), v: new Float32Array(6), tgt: new Float32Array(6) };
    }
    this.log = [];
    this.auto = opts.auto ?? true;
    this.mode = 'in';                // 'in': resting in the art window, as printed; 'out': summoned in front of the card
    // flight state (root): position, velocity, acceleration; waypoint and its spring rate
    this.P = [0, 0, 0]; this.V = [0, 0, 0]; this.A = [0, 0, 0]; this.W = [0, 0, 0]; this.hz = .6;
    this.att = [0, 0, 0];            // smoothed pitch (rz), yaw (ry), bank (rx)
    this.flapAmp = 0; this.flapHz = 1.3; this.phase = 0; this.glide = 0; this.face = 0;
    this.leg = null; this.plan = null; this.last = null;
    this.overlays = [];
    this.nextLook = 2 + this.r() * 3; this.nextRoar = 6 + this.r() * 6; this.nextLimb = 3 + this.r() * 3; this.lastLimb = null;
    this.want = { flap: .2, glide: 0, face: 0 };
  }

  // compatibility: trigger a behaviour or an overlay by name
  trigger(name, A = .8 + this.r() * .4, speed = 1) {
    if (OVERLAYS[name]) {
      const a = OVERLAYS[name](this.r, A);
      this.overlays.push({ name, a, t0: this.t, speed });
      for (const [t, s] of a.shake || []) (a.shakeAt ||= []).push([t, s]);
      this.log.push([+this.t.toFixed(2), name, +A.toFixed(2)]);
      return a;
    }
    if (name === 'summon' || name === 'recall') return this.toggle();
    const b = BEHAVIOURS[name](this.r, A);
    this.plan = { name, legs: b.legs, i: -1, t0: this.t, glow: b.glow };
    this.last = name;
    this.nextLeg();
    this.log.push([+this.t.toFixed(2), name, +A.toFixed(2)]);
    return b;
  }

  nextLeg() {
    const p = this.plan;
    p.i++;
    if (p.i >= p.legs.length) { this.plan = null; return; }
    const L = this.leg = p.legs[p.i];
    L.t0 = this.t;
    const base = this.mode === 'out' ? HOME : [0, 0, 0];
    this.W = L.to.map((v, k) => base[k] + v);
    this.hz = L.hz;
    this.want = { flap: L.flap ?? .8, glide: L.glide ?? 0, face: L.face ?? 0 };
    if (L.roar) this.trigger('roar', 1);
  }

  pick() {
    const names = Object.keys(WEIGHTS).filter(n => n !== this.last);
    let pick = this.r() * names.reduce((s, n) => s + WEIGHTS[n], 0), name = names[0];
    for (const n of names) { pick -= WEIGHTS[n]; if (pick <= 0) { name = n; break; } }
    this.trigger(name);
  }

  poke() { this.toggle(); }          // click: summon out of the window / call back in

  toggle() {
    this.overlays = [];
    if (this.mode === 'in') {
      this.mode = 'out';
      // crouch with the wings cocked up, one big downstroke out of the window, then settle into a hover
      this.plan = { name: 'summon', i: -1, legs: [
        { to: [0, -.2, -.9], dur: .35, hz: 1.4, flap: 0, glide: 1 },
        { to: [0, .1, 0], dur: 1.1, hz: .9, flap: 1.5 },
        { to: [0, 0, 0], dur: 1.2, hz: .6, flap: .9, face: .5 },
      ] };
      this.phase = Math.PI / 2;       // wings at the top of the stroke when the leap starts
      this.nextLeg();
      this.summonAt = this.t;
      this.nextLook = this.t + 3 + this.r() * 2;
      this.nextRoar = this.t + 5 + this.r() * 5;
      this.log.push([+this.t.toFixed(2), 'summon', 1]);
    } else {
      this.mode = 'in';
      this.plan = { name: 'recall', i: -1, legs: [{ to: [0, 0, 0], dur: 1.6, hz: .9, flap: .3, glide: .3 }] };
      this.nextLeg();
      this.log.push([+this.t.toFixed(2), 'recall', 1]);
    }
  }

  step(dt) {
    const sub = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / sub;
    for (let i = 0; i < sub; i++) this.tick(h);
    this.apply();
  }

  tick(dt) {
    this.t += dt;
    const t = this.t, S = this.s, n = this.noise, out = this.mode === 'out';
    // ---- schedule: legs, behaviours, head overlays
    if (this.plan && this.leg && t - this.leg.t0 >= this.leg.dur) this.nextLeg();
    if (!this.plan && out && this.auto) this.pick();
    if (out && t >= this.nextLook) { if (!this.overlays.some(o => o.name === 'look')) this.trigger('look'); this.nextLook = t + 2.2 + this.r() * 3.5; }
    if (out && this.auto && t >= this.nextLimb) {
      const pool = ['swish', 'swish', 'kick', 'grab'].filter(x => x !== this.lastLimb);
      const name = pool[Math.floor(this.r() * pool.length)];
      if (!this.overlays.some(o => o.name === name)) { this.trigger(name); this.lastLimb = name; }
      this.nextLimb = t + 2.2 + this.r() * 4;
    }
    if (out && this.auto && t >= this.nextRoar) { if (!this.overlays.some(o => o.name === 'roar')) this.trigger('roar'); this.nextRoar = t + 7 + this.r() * 8; }
    if (!out && !this.plan) { this.W = [0, 0, 0]; this.want = { flap: 0, glide: 0, face: 0 }; this.hz = .9; }

    // ---- flight controller: critically damped spring toward the waypoint + wandering hover offset
    const k = this.k = lerp(this.k ?? 0, out ? 1 : 0, Math.min(1, dt * 1.5));
    const wob = [n[0](t * .23) * .05, n[4](t * .31 + 3) * .035, n[2](t * .19 + 7) * .06].map(v => v * k);
    const w = 2 * Math.PI * this.hz;
    for (let i = 0; i < 3; i++) {
      const a = w * w * (this.W[i] + wob[i] - this.P[i]) - 2 * .9 * w * this.V[i];
      this.A[i] = lerp(this.A[i], a, Math.min(1, dt * 12));
      this.V[i] += a * dt; this.P[i] += this.V[i] * dt;
    }

    // ---- wings: one oscillator; effort sets rate and amplitude, glide holds them up with small beats
    const want = this.want;
    this.glide = lerp(this.glide, want.glide, Math.min(1, dt * 3));
    const effort = out || this.plan ? want.flap : 0;
    this.flapAmp = lerp(this.flapAmp, effort * (1 - .7 * this.glide) + (out ? .12 : .04), Math.min(1, dt * 3));
    this.flapHz = lerp(this.flapHz, 1.05 + .45 * Math.min(1.4, effort), Math.min(1, dt * 2));
    this.phase += 2 * Math.PI * this.flapHz * dt;
    const ph = this.phase + .35 * Math.sin(this.phase);          // quick downstroke, slower recovery
    // wings stay in the printed pose until the body has cleared the card plane: a tip swung forward while the body is
    // still in the window would poke through the frame
    const free = this.free = smooth((this.P[2] - .08) / .3);
    const up = Math.sin(ph), amp = this.flapAmp * free, raise = .18 * this.glide * free;
    for (const [arm, fore, up1, up2, mid, low, sg] of [['l_arm', 'l_fore', 'l_up', 'l_up2', 'l_mid', 'l_low', -1], ['r_arm', 'r_fore', 'r_up', 'r_up2', 'r_mid', 'r_low', 1]]) {
      // in-plane stroke (rz) carries the motion; sweep toward the viewer (ry) stays small so the membrane stays wide
      S[arm].tgt[2] += sg * (.36 * amp * up + raise);
      S[arm].tgt[1] += -sg * (.12 * amp * Math.cos(ph) + .06 * k * free);
      S[fore].tgt[2] += sg * (.12 * amp * Math.sin(ph - .5) + .3 * raise);
      S[up1].tgt[2] += sg * .05 * amp * Math.sin(ph - .9);
      S[mid].tgt[2] += sg * .04 * amp * Math.sin(ph - 1);
      S[low].tgt[2] += sg * .04 * amp * Math.sin(ph - 1.1);
    }

    // ---- attitude from the flight: pitch up when climbing, bank into turns, face the viewer when asked
    this.face = lerp(this.face, out ? want.face : 0, Math.min(1, dt * 1.5));
    const pitch = clamp(.55 * this.V[1] - .12 * this.A[0] + .03 * k * n[1](t * .4), LIM.pitch);
    const bank = clamp(.22 * this.A[2] + .05 * k * n[3](t * .27), LIM.bank);
    const yaw = clamp(-this.face * 12 * DEG + .35 * this.V[0] * k + .04 * k * n[5](t * .2), LIM.yaw);
    const att = this.att, ka = Math.min(1, dt * 5);
    att[0] = lerp(att[0], pitch, ka); att[1] = lerp(att[1], yaw * free, ka); att[2] = lerp(att[2], bank * free, ka);   // out-of-plane only once clear
    const lift = -.018 * amp * Math.cos(ph) * k;                  // body rises on each downstroke
    this.root = [att[2], att[1], att[0], this.P[0], this.P[1] + lift, this.P[2]];

    // ---- head and neck: a slow gaze, pointer, overlays
    S.neck1.tgt[0] += k * .025 * n[2](t * .3 + 5);
    S.neck2.tgt[1] += k * .04 * n[3](t * .25 + 9);
    S.head.tgt[0] += k * .03 * n[5](t * .4 + 1); S.head.tgt[2] += k * .025 * n[2](t * .33 + 20);
    S.head.tgt[1] += .08 * this.face;
    if (this.pointer && out) { S.head.tgt[1] += this.pointer[0] * .12; S.neck2.tgt[0] += -this.pointer[1] * .05; }
    // limbs: idle sway, and they follow the flight (tail counters the pitch, legs tuck while gliding)
    S.tail1.tgt[2] += k * (.06 * n[1](t * .21 + 31) - .5 * att[0]);
    S.tail2.tgt[2] += k * .09 * n[3](t * .27 + 47);
    S.leg_b2.tgt[2] += k * (.04 * n[0](t * .3 + 13) + .1 * this.glide);
    S.foot_b.tgt[2] += k * (.07 * n[4](t * .35 + 17) + .14 * this.glide);
    S.arm2.tgt[2] += k * .05 * n[5](t * .31 + 23);
    let glow = 0;
    if (this.plan?.glow) glow = Math.max(glow, track([[0, 0], ...this.plan.glow], t - (this.plan.t0 ?? t)));
    this.overlays = this.overlays.filter(o => {
      const u = (t - o.t0) * o.speed, a = o.a;
      if (u > a.dur) return false;
      for (const key in a.keys) { const [bone, ch] = key.split('.'); S[bone].tgt[CH.indexOf(ch)] += track(a.keys[key], u); }
      if (a.glow) glow = Math.max(glow, track(a.glow, u));
      if (a.tremor && u > a.tremor[0] && u < a.tremor[1]) S.head.tgt[2] += a.tremor[2] * Math.sin(u * 140) * (1 - (u - a.tremor[0]) / (a.tremor[1] - a.tremor[0]));
      if (a.shakeAt) for (const sh of a.shakeAt) if (!sh.done && u >= sh[0]) {
        sh.done = true; const ang = this.r() * Math.PI * 2; this.shake.vx += Math.cos(ang) * sh[1]; this.shake.vy += Math.sin(ang) * sh[1];
      }
      return true;
    });
    if (this.summonAt != null) {
      const u = t - this.summonAt;
      glow = Math.max(glow, u < .35 ? u / .35 * .3 : Math.max(0, 1 - (u - .35) / 1.6));
      this.flash = u < .35 ? smooth(u / .35) * .5 : Math.max(0, 1 - (u - .35) / .9);
      if (u > .35 && !this.kicked) { this.kicked = true; this.shake.vx += .4; this.shake.vy -= .3; }
      if (u > 2.5) { this.summonAt = null; this.kicked = false; this.flash = 0; }
    }
    this.glow = lerp(this.glow, glow, Math.min(1, dt * 10));

    // ---- springs on wing / neck bones (semi-implicit Euler), follow-through against the parent's angular velocity
    for (const b of this.skel.bones) {
      const st = S[b.id];
      if (st.drag && b.p) { const pv = S[b.p.id].v; st.tgt[1] -= st.drag * pv[1]; st.tgt[2] -= st.drag * pv[2]; }
      for (let c = 0; c < 6; c++) {
        const a = st.w * st.w * (st.tgt[c] - st.x[c]) - 2 * st.z * st.w * st.v[c];
        st.v[c] += a * dt; st.x[c] += st.v[c] * dt;
      }
      st.tgt.fill(0);
    }
    const kk = 900, c = 18, sh = this.shake;
    sh.vx += (-kk * sh.x - c * sh.vx) * dt; sh.vy += (-kk * sh.y - c * sh.vy) * dt;
    sh.x += sh.vx * dt; sh.y += sh.vy * dt;
  }

  apply() {
    const ext = this.external;
    for (const b of this.skel.bones) {
      const x = this.s[b.id].x;
      b.rx = x[0]; b.ry = x[1]; b.rz = x[2]; b.tx = x[3]; b.ty = x[4]; b.tz = x[5];
      if (ext && ext[b.id] && b.id !== 'root' && b.id !== 'body') {   // Spine drives in-plane wing / neck rotation only
        b.rz = ext[b.id].rz * .6 + x[2] * .6;
      }
    }
    const r = this.root;
    if (r) { const b = this.skel.byId.root; [b.rx, b.ry, b.rz, b.tx, b.ty, b.tz] = r; }
    // rigid torso; cutout segments turn in the card plane only, within their limits
    for (const id of ['body', 'chest', 'tail3', 'leg_f']) {
      const b = this.skel.byId[id]; if (b) { b.rx = b.ry = b.rz = b.tx = b.ty = b.tz = 0; b.sc = 1; }
    }
    for (const id in LIMB) {
      const b = this.skel.byId[id]; if (!b) continue;
      const o = this.pose?.[id];
      b.rz = o != null ? o : clampTo(b.rz, LIMB[id]);
      b.rx = b.ry = b.tx = b.ty = b.tz = 0;
    }
  }
}

export const ACTION_NAMES = [...Object.keys(BEHAVIOURS), ...Object.keys(OVERLAYS)];
