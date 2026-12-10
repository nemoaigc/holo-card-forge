// Weighted, random behaviour for the multi-plane dragon.
//
// Nothing is a sine wave on a bone. Actions are short keyframed *targets* (anticipation → strike → hold →
// recover); every bone channel then chases its target through its own damped spring, so motion gets weight
// (heavy root, quick head), overshoot and settle for free. Chains add follow-through: a child's target is
// pushed against its parent's angular velocity, so tail tips and wing fingers trail and whip.
// The scheduler picks the next action, gap, intensity and speed at random, never the same action twice in a row.

const CH = ['rx', 'ry', 'rz', 'tx', 'ty', 'tz'];

// spring frequency (Hz) and damping ratio per bone; drag: follow-through gain on the parent's angular velocity
const SPRING = {
  root: [1.6, .62], body: [2.4, .55], chest: [3.0, .5],
  neck1: [2.6, .42], neck2: [3.2, .4], head: [4.2, .38], jaw: [7, .45],
  arm1: [3.4, .42], arm2: [4.2, .36],
  tail1: [2.2, .34], tail2: [2.0, .28, .22], tail3: [1.8, .24, .3],
  leg_b: [2.6, .4], leg_b2: [2.6, .32, .15], leg_f: [3, .4],
  l_arm: [2.6, .5], l_fore: [3, .45, .06], l_up: [2.8, .34, .09], l_up2: [2.6, .3, .11], l_mid: [2.6, .32, .1], l_low: [2.4, .3, .12],
  r_arm: [2.6, .5], r_fore: [3, .45, .06], r_up: [2.8, .34, .09], r_up2: [2.6, .3, .11], r_mid: [2.6, .32, .1], r_low: [2.4, .3, .12],
};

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

const EASE = {
  lin: t => t,
  in: t => t * t * t,                                  // slow start (anticipation / wind-up)
  out: t => 1 - Math.pow(1 - t, 3),                    // explosive start, soft landing (strike)
  io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
};

// keys: [[time, value, ease]] — ease applies to the segment ending at that key
function track(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1, e = 'io'] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      return v0 + (v1 - v0) * EASE[e]((t - t0) / (t1 - t0 || 1));
    }
  }
  return keys[keys.length - 1][1];
}

// ---- actions: build(r, A) → { dur, keys: { 'bone.ch': keys }, glow?: keys, shake?: [t, strength][], impulses?: [t, 'bone.ch', v][] }
// left wing raise = -rz, right wing raise = +rz; wings forward (toward viewer) = l: +ry, r: -ry
const ACTIONS = {
  roar(r, A) {
    const s = .4 + r() * .15, h = s + .18, e = h + .7 + r() * .5, d = e + .9;
    return { dur: d, keys: {
      'neck1.rx': [[0, 0], [s, -.1 * A, 'in'], [h, .16 * A, 'out'], [e, .12 * A], [d, 0, 'io']],
      'neck1.tz': [[0, 0], [s, -.06 * A, 'in'], [h, .24 * A, 'out'], [e, .18 * A], [d, 0, 'io']],
      'neck1.rz': [[0, 0], [s, -.08 * A, 'in'], [h, .1 * A, 'out'], [e, .08 * A], [d, 0, 'io']],
      'neck2.rx': [[0, 0], [s, -.06 * A, 'in'], [h, .1 * A, 'out'], [e, .08 * A], [d, 0]],
      'head.rx': [[0, 0], [s, -.08 * A, 'in'], [h, .1 * A, 'out'], [e, .06 * A], [d, 0]],
      'head.tz': [[0, 0], [h, .08 * A, 'out'], [e, .06 * A], [d, 0]],
      'head.rz': [[0, 0], [s, -.06 * A, 'in'], [h, .12 * A, 'out'], [e, .1 * A], [d, 0]],
      'jaw.rz': [[0, 0], [s, .03, 'in'], [h, -.2 * A, 'out'], [e, -.16 * A], [d, 0]],
      'chest.rx': [[0, 0], [s, -.06 * A, 'in'], [h, .1 * A, 'out'], [e, .06 * A], [d, 0]],
      'root.tz': [[0, 0], [s, -.04 * A, 'in'], [h, .1 * A, 'out'], [e, .07 * A], [d, 0]],
      'arm1.rz': [[0, 0], [s, .1 * A, 'in'], [h, -.18 * A, 'out'], [e, -.12 * A], [d, 0]],
      'arm1.rx': [[0, 0], [h, .25 * A, 'out'], [e, .2 * A], [d, 0]],
      'l_arm.rz': [[0, 0], [s, -.12 * A, 'in'], [h, .1 * A, 'out'], [d, 0]],
      'r_arm.rz': [[0, 0], [s, .12 * A, 'in'], [h, -.1 * A, 'out'], [d, 0]],
      'l_arm.ry': [[0, 0], [h, .25 * A, 'out'], [e, .2 * A], [d, 0]],
      'r_arm.ry': [[0, 0], [h, -.25 * A, 'out'], [e, -.2 * A], [d, 0]],
    }, glow: [[0, 0], [s, .2], [h, 1, 'out'], [e, .8], [d, 0]], tremor: [h, e, .025 * A], shake: [[h, .5 * A]] };
  },
  flap(r, A) {
    const n = 2 + Math.floor(r() * 3), T = .62 + r() * .25, keys = {}, imp = [];
    const L = (k, v) => (keys[k] ||= [[0, 0]]).push(v);
    for (let i = 0; i < n; i++) {
      const t0 = .1 + i * T, up = t0 + T * .55, dn = t0 + T;
      const a = A * (1 - i * .08);
      L('l_arm.rz', [up, -.4 * a, 'io']); L('l_arm.rz', [dn, .3 * a, 'out']);
      L('r_arm.rz', [up, .4 * a, 'io']); L('r_arm.rz', [dn, -.3 * a, 'out']);
      L('l_fore.rz', [up, -.14 * a, 'io']); L('l_fore.rz', [dn, .16 * a, 'out']);
      L('r_fore.rz', [up, .14 * a, 'io']); L('r_fore.rz', [dn, -.16 * a, 'out']);
      L('l_arm.ry', [up, -.25 * a, 'io']); L('l_arm.ry', [dn, .4 * a, 'out']);
      L('r_arm.ry', [up, .25 * a, 'io']); L('r_arm.ry', [dn, -.4 * a, 'out']);
      L('root.ty', [up, -.03 * a, 'io']); L('root.ty', [dn + .08, .05 * a, 'out']);
      L('chest.rx', [up, -.05 * a]); L('chest.rx', [dn, .06 * a, 'out']);
      imp.push([up + T * .2, 'root.ty', .25 * a]);
    }
    const end = .1 + n * T;
    for (const k of Object.keys(keys)) keys[k].push([end + .7, 0, 'io']);
    return { dur: end + .8, keys, impulses: imp };
  },
  lunge(r, A) {
    const s = .32 + r() * .1, h = s + .2, e = h + .5 + r() * .5, d = e + 1.1;
    return { dur: d, keys: {
      'root.tz': [[0, 0], [s, -.1 * A, 'in'], [h, .62 * A, 'out'], [e, .52 * A], [d, 0, 'io']],
      'root.ty': [[0, 0], [s, -.05 * A, 'in'], [h, .06 * A, 'out'], [e, .04 * A], [d, 0]],
      'root.rx': [[0, 0], [s, -.08 * A, 'in'], [h, .12 * A, 'out'], [e, .08 * A], [d, 0]],
      'neck1.rx': [[0, 0], [s, -.15 * A, 'in'], [h, .16 * A, 'out'], [e, .12 * A], [d, 0]],
      'neck1.tz': [[0, 0], [s, -.06 * A, 'in'], [h, .14 * A, 'out'], [e, .1 * A], [d, 0]],
      'head.rx': [[0, 0], [s, -.06 * A, 'in'], [h, .1 * A, 'out'], [e, .08 * A], [d, 0]],
      'jaw.rz': [[0, 0], [h, -.22 * A, 'out'], [e, -.12 * A], [d, 0]],
      'arm1.rx': [[0, 0], [s, -.2 * A, 'in'], [h, .55 * A, 'out'], [e, .45 * A], [d, 0]],
      'arm2.rx': [[0, 0], [h, .35 * A, 'out'], [e, .25 * A], [d, 0]],
      'arm1.rz': [[0, 0], [s, .15 * A, 'in'], [h, -.2 * A, 'out'], [d, 0]],
      'l_arm.ry': [[0, 0], [s, -.4 * A, 'in'], [h, .55 * A, 'out'], [e, .4 * A], [d, 0]],
      'r_arm.ry': [[0, 0], [s, .4 * A, 'in'], [h, -.55 * A, 'out'], [e, -.4 * A], [d, 0]],
      'l_arm.rz': [[0, 0], [s, -.2 * A, 'in'], [h, .15 * A, 'out'], [d, 0]],
      'r_arm.rz': [[0, 0], [s, .2 * A, 'in'], [h, -.15 * A, 'out'], [d, 0]],
      'tail1.ry': [[0, 0], [h, -.3 * A, 'out'], [d, 0]],
    }, glow: [[0, 0], [h, .8, 'out'], [e, .5], [d, 0]], shake: [[h, .8 * A]] };
  },
  // out of the window: crouch, one big downstroke to take off, two more beats while gliding forward
  summon(r, A) {
    const c = .35, t1 = c + .28, keys = {};
    const L = (k, ...v) => (keys[k] ||= [[0, 0]]).push(...v);
    L('root.ty', [c, -.05, 'in'], [t1, .08, 'out'], [t1 + .6, .02], [2.2, 0]);
    L('root.rx', [c, -.12, 'in'], [t1, .1, 'out'], [2.2, 0]);
    L('neck1.rx', [c, -.12, 'in'], [t1 + .1, .15, 'out'], [2.2, 0]);
    for (const [arm, fore, sg] of [['l_arm', 'l_fore', -1], ['r_arm', 'r_fore', 1]]) {
      L(`${arm}.rz`, [c, .4 * sg, 'in'], [t1, -.35 * sg, 'out'], [t1 + .35, .3 * sg], [t1 + .6, -.25 * sg, 'out'], [t1 + .95, .2 * sg], [t1 + 1.2, -.12 * sg, 'out'], [2.2, 0]);
      L(`${fore}.rz`, [c, .15 * sg, 'in'], [t1, -.15 * sg, 'out'], [t1 + .35, .1 * sg], [t1 + .6, -.1 * sg, 'out'], [2.2, 0]);
      L(`${arm}.ry`, [c, .3 * sg, 'in'], [t1, -.45 * sg, 'out'], [t1 + .35, .15 * sg], [t1 + .6, -.3 * sg, 'out'], [t1 + .95, .05 * sg], [2.2, 0]);
    }
    return { dur: 2.3, keys, glow: [[0, 0], [t1, .7, 'out'], [2.2, 0]], shake: [[t1, .5]], impulses: [[t1, 'root.tz', 1.2]] };
  },
  recall(r, A) {
    const keys = {};
    const L = (k, ...v) => (keys[k] ||= [[0, 0]]).push(...v);
    for (const [arm, fore, sg] of [['l_arm', 'l_fore', -1], ['r_arm', 'r_fore', 1]]) {
      L(`${arm}.rz`, [.3, .45 * sg, 'out'], [.9, .3 * sg], [1.5, 0, 'io']);       // wings fold up while it flies back
      L(`${arm}.ry`, [.3, .5 * sg, 'out'], [.9, .3 * sg], [1.5, 0, 'io']);
      L(`${fore}.rz`, [.3, .4 * sg, 'out'], [1.5, 0, 'io']);
    }
    L('root.rx', [.3, .1, 'out'], [1.5, 0]);
    return { dur: 1.6, keys };
  },
  tail(r, A) {
    const w = .3 + r() * .15, s = w + .16, d = s + 1.4, dir = r() < .5 ? 1 : -1;
    return { dur: d, keys: {
      'tail1.rz': [[0, 0], [w, .22 * A * dir, 'in'], [s, -.4 * A * dir, 'out'], [s + .5, -.1 * A * dir], [d, 0]],
      'tail1.ry': [[0, 0], [w, -.2 * A, 'in'], [s, .5 * A, 'out'], [d, 0]],
      'tail2.rz': [[0, 0], [s, -.2 * A * dir, 'out'], [d, 0]],
      'body.rz': [[0, 0], [w, -.03 * A * dir, 'in'], [s, .05 * A * dir, 'out'], [d, 0]],
      'leg_b.rz': [[0, 0], [s, .15 * A, 'out'], [d, 0]],
    } };
  },
  look(r, A) {
    const yaw = (r() * 2 - 1) * .35 * A, pitch = (r() * 2 - 1) * .18 * A, m = .18 + r() * .1, hold = .8 + r() * 1.4;
    return { dur: m + hold + .6, overlay: true, keys: {
      'neck2.ry': [[0, 0], [m, yaw * .5, 'out'], [m + hold, yaw * .45], [m + hold + .6, 0]],
      'head.ry': [[0, 0], [m, yaw, 'out'], [m + hold, yaw * .9], [m + hold + .6, 0]],
      'head.rx': [[0, 0], [m, pitch, 'out'], [m + hold, pitch], [m + hold + .6, 0]],
      'head.rz': [[0, 0], [m, -yaw * .2, 'out'], [m + hold + .6, 0]],
    } };
  },
  claw(r, A) {
    const u = .3 + r() * .1, s = u + .12, d = s + 1;
    return { dur: d, keys: {
      'arm1.rz': [[0, 0], [u, .35 * A, 'in'], [s, -.4 * A, 'out'], [d, 0]],
      'arm1.rx': [[0, 0], [u, -.1 * A, 'in'], [s, .45 * A, 'out'], [s + .3, .3 * A], [d, 0]],
      'arm2.rz': [[0, 0], [u, .2 * A, 'in'], [s, -.3 * A, 'out'], [d, 0]],
      'chest.rz': [[0, 0], [u, .03 * A], [s, -.05 * A, 'out'], [d, 0]],
      'neck1.rx': [[0, 0], [s, .12 * A, 'out'], [d, 0]],
    }, shake: [[s, .25 * A]] };
  },
};
const WEIGHTS = { roar: 2, flap: 3.5, tail: 2, look: 2.5, claw: 1.5, lunge: 1 };

export class Motion {
  constructor(skel, seed = 1, opts = {}) {
    this.skel = skel;
    this.r = rng(seed);
    this.t = 0;
    this.active = [];
    this.last = null;
    this.next = .6 + this.r() * 1.2;
    this.nextLook = 2 + this.r() * 3;
    this.glow = 0;
    this.shake = { x: 0, y: 0, vx: 0, vy: 0 };
    this.pointer = null;
    this.external = null;           // optional driver (Spine) for in-plane channels
    this.noise = CH.map((_, i) => noise1(seed * 7 + i));
    this.s = {};
    for (const b of skel.bones) {
      const [f, z, drag = 0] = SPRING[b.id] || [3, .5];
      this.s[b.id] = { w: 2 * Math.PI * f, z, drag, x: new Float32Array(6), v: new Float32Array(6), tgt: new Float32Array(6) };
    }
    this.log = [];
    this.auto = opts.auto ?? true;
    this.mode = 'in';               // 'in': resting in the art window, as printed; 'out': summoned in front of the card
  }

  trigger(name, A = .8 + this.r() * .45, speed = .85 + this.r() * .3) {
    const a = ACTIONS[name](this.r, A);
    this.active.push({ name, a, t0: this.t, speed });
    if (!a.overlay) this.last = name;
    this.log.push([+this.t.toFixed(2), name, +A.toFixed(2)]);
    for (const [t, strength] of a.shake || []) a.shakeAt = (a.shakeAt || []).concat([[t, strength]]);
    return a;
  }

  busy() { return this.active.some(x => !x.a.overlay); }

  schedule() {
    if (!this.auto || this.mode !== 'out') return;
    if (this.t >= this.next && !this.busy()) {
      const names = Object.keys(WEIGHTS).filter(n => n !== this.last && n !== 'look');
      let sum = names.reduce((s, n) => s + WEIGHTS[n], 0), pick = this.r() * sum, name = names[0];
      for (const n of names) { pick -= WEIGHTS[n]; if (pick <= 0) { name = n; break; } }
      const a = this.trigger(name);
      this.next = this.t + a.dur / .9 + .6 + this.r() * 2.6;
    }
    if (this.t >= this.nextLook) {
      if (!this.active.some(x => x.name === 'look')) this.trigger('look');
      this.nextLook = this.t + 2.5 + this.r() * 4;
    }
  }

  poke() { this.toggle(); }         // click: summon out of the window / call back in

  toggle() {
    this.active = [];
    if (this.mode === 'in') {
      this.mode = 'out';
      this.trigger('summon', 1, 1);
      this.next = this.t + 2.8 + this.r() * 1.2;
      this.nextLook = this.t + 3 + this.r() * 2;
    } else {
      this.mode = 'in';
      this.trigger('recall', 1, 1);
    }
  }

  step(dt) {
    const sub = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / sub;
    for (let i = 0; i < sub; i++) this.tick(h);
    this.apply();
  }

  tick(dt) {
    this.t += dt;
    this.schedule();
    const t = this.t, S = this.s, n = this.noise;
    // idle targets: hover bob, breathing, a slow drifting gaze; amplitudes wander too
    for (const id in S) S[id].tgt.fill(0);
    const out = this.mode === 'out';
    this.k = (this.k ?? 0) + ((out ? 1 : 0) - (this.k ?? 0)) * Math.min(1, dt * 1.5);    // idle amplitude: calm in the card
    const K = .2 + .8 * this.k;
    if (out) {                      // hovering in front of the card, a little higher, chest toward the viewer
      S.root.tgt[5] += .95; S.root.tgt[4] += .16; S.root.tgt[0] += .06;
      S.l_arm.tgt[1] += .12; S.r_arm.tgt[1] -= .12;
    }
    const bob = n[4](t * .35 + 3);
    S.root.tgt[4] += K * (.025 * Math.sin(t * 2.3 + bob * 2) + .012 * bob);
    S.root.tgt[0] += K * .03 * n[0](t * .2); S.root.tgt[1] += K * .06 * n[1](t * .17);
    S.chest.tgt[0] += .02 * Math.sin(t * 1.9);
    S.neck1.tgt[0] += K * .05 * n[2](t * .3 + 5); S.neck2.tgt[1] += K * .08 * n[3](t * .25 + 9);
    S.head.tgt[0] += K * .05 * n[5](t * .4 + 1); S.head.tgt[2] += K * .04 * n[2](t * .33 + 20);
    const hover = Math.sin(t * 2.3 + bob * 2);       // hovering = slow wingbeats in step with the bob
    S.l_arm.tgt[2] += -.16 * K * hover; S.r_arm.tgt[2] += .16 * K * hover;
    S.l_arm.tgt[1] += .2 * K * hover; S.r_arm.tgt[1] += -.2 * K * hover;
    S.l_fore.tgt[2] += -.08 * K * hover; S.r_fore.tgt[2] += .08 * K * hover;
    S.tail1.tgt[2] += K * .08 * n[1](t * .3 + 11); S.tail1.tgt[1] += K * .14 * n[3](t * .23 + 2);
    if (this.pointer && out) { S.head.tgt[1] += this.pointer[0] * .25; S.neck2.tgt[0] += -this.pointer[1] * .12; }
    // actions
    let glow = 0;
    this.active = this.active.filter(act => {
      const u = (t - act.t0) * act.speed, a = act.a;
      if (u > a.dur) return false;
      for (const k in a.keys) {
        const [bone, ch] = k.split('.');
        S[bone].tgt[CH.indexOf(ch)] += track(a.keys[k], u);
      }
      if (a.glow) glow = Math.max(glow, track(a.glow, u));
      if (a.tremor && u > a.tremor[0] && u < a.tremor[1]) {
        S.head.tgt[2] += a.tremor[2] * Math.sin(u * 150) * (1 - (u - a.tremor[0]) / (a.tremor[1] - a.tremor[0]));
        S.neck2.tgt[0] += a.tremor[2] * .6 * Math.sin(u * 131 + 1);
      }
      if (a.impulses) for (const im of a.impulses) if (!im.done && u >= im[0]) {
        im.done = true; const [bone, ch] = im[1].split('.'); S[bone].v[CH.indexOf(ch)] += im[2];
      }
      if (a.shakeAt) for (const sh of a.shakeAt) if (!sh.done && u >= sh[0]) {
        sh.done = true; const ang = this.r() * Math.PI * 2; this.shake.vx += Math.cos(ang) * sh[1]; this.shake.vy += Math.sin(ang) * sh[1];
      }
      return true;
    });
    this.glow += (glow - this.glow) * Math.min(1, dt * 10);
    // springs (semi-implicit Euler); follow-through against the parent's angular velocity
    for (const b of this.skel.bones) {
      const st = S[b.id];
      if (st.drag && b.p) {
        const pv = S[b.p.id].v;
        st.tgt[0] -= st.drag * pv[0]; st.tgt[1] -= st.drag * pv[1]; st.tgt[2] -= st.drag * pv[2];
      }
      if (b.id === 'tail1' || b.id === 'l_up' || b.id === 'r_up' || b.id === 'l_mid' || b.id === 'r_mid') {   // inertia from the body's travel
        st.tgt[0] -= .5 * S.root.v[4] + .3 * S.root.v[5];
      }
      for (let c = 0; c < 6; c++) {
        const a = st.w * st.w * (st.tgt[c] - st.x[c]) - 2 * st.z * st.w * st.v[c];
        st.v[c] += a * dt; st.x[c] += st.v[c] * dt;
      }
    }
    // camera shake: stiff damped spring
    const k = 900, c = 18, sh = this.shake;
    sh.vx += (-k * sh.x - c * sh.vx) * dt; sh.vy += (-k * sh.y - c * sh.vy) * dt;
    sh.x += sh.vx * dt; sh.y += sh.vy * dt;
  }

  apply() {
    const ext = this.external;
    for (const b of this.skel.bones) {
      const x = this.s[b.id].x;
      b.rx = x[0]; b.ry = x[1]; b.rz = x[2]; b.tx = x[3]; b.ty = x[4]; b.tz = x[5];
      if (ext && ext[b.id]) {                 // Spine drives the in-plane channels (it has its own physics)
        const e = ext[b.id];
        b.rz = e.rz + x[2] * .25; b.tx = e.tx; b.ty = e.ty + (b.id === 'root' ? x[4] : 0);
        if (b.id === 'l_arm' || b.id === 'r_arm') b.ry += e.rz * 1.1;   // a raised wing also sweeps back, a lowered one forward
      }
    }
    this.skel.byId.chest.sc = 1 + .01 * Math.sin(this.t * 1.9);
  }
}

export const ACTION_NAMES = Object.keys(ACTIONS);
