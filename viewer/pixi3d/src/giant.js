// Giant kit (viewer.motion = "giant", Obelisk): a colossus that rises out of the card, stands, and acts slowly.
//
// Weighted mesh (viewer.weights, rig.js makeField): the layers (back blades, arms, head behind the shoulder pads and
// collar, torso) are completed parts (pipeline/rig_parts.py); every vertex blends up to 4 bones, so shoulders, elbows,
// wrists, neck and the blade roots bend smoothly and the chest breathes. In the card plane joints turn within limb;
// out of the plane (limb3: rx = swing toward the viewer, ry = turn) the arms swing forward for a punch and the head
// tilts back to roar. Most of the weight comes from the whole body: one root (position, yaw, pitch, scale) driven
// through slow, heavily damped springs, keyframed summon / recall and random behaviours with long wind-ups,
// fast strikes and slow recoveries. Impacts shake the card, flash the window and throw a little dust and light
// (events read by main.js). The camera drops to a low angle while the giant is out, so it is seen from below.
//
// Config (cards/pixi3d/<slug>.json → viewer): spring (bone → [Hz, damping]), limb (in-plane rz limits), limb3
// (out-of-plane limits per bone and channel), rigid, giant: { out (root pose in front of the card), weights,
// feet / window (art px points where dust rises), points ({bone: [X, Y]}: a fist or foot that lands), arms ({l: [arm, fore, fist, out sign], r: …}) }.
import { clampTo, lerp, noise1, rng, smooth, track } from './motion.js';

const CH = ['rx', 'ry', 'rz', 'tx', 'ty', 'tz'];
const RC = ['rx', 'ry', 'rz', 'tx', 'ty', 'tz', 'sc'];

let SPRING = {}, LIMB = {}, LIMB3 = {}, RIGID = [], G = {};

export function configure(v) {
  SPRING = v.spring || {};
  LIMB = v.limb || {};
  LIMB3 = v.limb3 || {};
  RIGID = v.rigid || [];
  G = v.giant || {};
}

// ---- behaviours: (r, A, g) → { dur, keys: {'bone.ch' | 'root.ch': [[t, v], …]}, glow?, tremor?: [[t0, t1, amp]],
// events?: [[t, kind, spec]] }. Root keys are added to the root target; bone keys to the bone's spring target.
// knee buffer: knees come at the viewer (thigh rx < 0), shins fold back, feet stay flat, hips drop. k: depth 0..1
function crouchKeys(times, k) {
  const at = (v) => times.map(([t, f]) => [t, v * f * k]);
  return {
    'l_thigh.rx': at(-.32), 'r_thigh.rx': at(-.3), 'l_shin.rx': at(.58), 'r_shin.rx': at(.55),
    'l_foot.rx': at(-.24), 'r_foot.rx': at(-.24), 'root.ty#crouch': at(-.06),   // '#…' lets two tracks drive one channel
  };
}

const BEHAVIOURS = {
  // 走两步: weight onto one leg, the other knee lifts toward the viewer and stamps down a little closer; then the other
  stride(r, A, first = r() < .5 ? 'l' : 'r') {
    const keys = { 'root.tz': [[0, 0]], 'root.tx': [[0, 0]], 'root.rz': [[0, 0]], 'root.ty': [[0, 0]] };
    const events = [];
    let t = .3, z = 0;
    for (const [i, side] of [first, first === 'l' ? 'r' : 'l'].entries()) {
      const sg = side === 'l' ? 1 : -1, lift = .95 + r() * .2, plant = lift + .55, settle = plant + .5;
      for (const [b, v] of [['thigh', -.5], ['shin', .72], ['foot', -.28]]) {
        const k = `${side}_${b}.rx`;
        keys[k] = [...(keys[k] || [[0, 0]]), [t, 0], [t + lift, v * A], [t + plant, 0]];
      }
      z += .045 * A;
      keys['root.tx'].push([t + .5, sg * .045 * A], [t + plant, sg * .02 * A], [t + settle, 0]);
      keys['root.rz'].push([t + .5, -sg * .025 * A], [t + plant, 0]);
      keys['root.ty'].push([t + lift, .012], [t + plant, -.03 * A], [t + settle, 0]);
      keys['root.tz'].push([t + plant, z]);
      events.push([t + plant, 'impact', { at: `${side}_foot`, s: .5 * A, dust: 14 }]);
      t += settle + .15;
    }
    keys['root.tz'].push([t + .4, z], [t + 2, 0]);                      // drift back to his mark, unhurried
    return { dur: t + 2, keys, glow: [[0, 0], [t, .3], [t + 2, 0]], events };
  },
  // 握拳蓄力: crouch, lats flare, fists grind, the ground starts to shake, then a slow exhale
  clench(r, A) {
    const w = 1.1 + r() * .4, h = w + 1 + r() * .6, d = h + 1.3;
    return { dur: d, keys: {
      'root.ty': [[0, 0], [w, -.035 * A], [h, -.045 * A], [d, 0]],
      'root.rx': [[0, 0], [w, .05 * A], [h, .06 * A], [d, 0]],
      'root.sc': [[0, 0], [w, .015 * A], [h, .022 * A], [d, 0]],
      'l_arm.rz': [[0, 0], [w, -.07 * A], [h, -.09 * A], [d, 0]],
      'r_arm.rz': [[0, 0], [w, .07 * A], [h, .09 * A], [d, 0]],
      'l_fore.rz': [[0, 0], [w, .16 * A], [h, .22 * A], [d, 0]],
      'r_fore.rz': [[0, 0], [w, -.16 * A], [h, -.22 * A], [d, 0]],
      'l_fist.rz': [[0, 0], [w, .09 * A], [h, .12 * A], [d, 0]],
      'r_fist.rz': [[0, 0], [w, -.09 * A], [h, -.12 * A], [d, 0]],
      'head.rx': [[0, 0], [w, .06 * A], [h, .08 * A], [d, 0]],
    }, glow: [[0, 0], [w, .5], [h, 1], [d, 0]], tremor: [[w * .5, h, .05 * A]],
    events: [[h, 'impact', { at: 'feet', s: .25 * A, dust: 18 }]] };
  },
  // Fist of Fate-like: wind up (arm back, shoulder turned away), then the arm swings forward at the viewer as the
  // whole body lunges; impact light at the fist; a slow pull back
  punch(r, A, side = r() < .5 ? 'l' : 'r') {
    const [arm, fore, fist, out] = G.arms[side], yawSide = side === 'l' ? 1 : -1;
    const w = 1.1 + r() * .4, s = w + .26, hold = s + .45 + r() * .3, d = hold + 1.6;
    return { dur: d, side, keys: {
      // the fist comes straight at the viewer: the arm swings forward (rx) and in toward the centre line (rz), and the
      // fist grows on top of the perspective so the strike reads head-on
      [`${arm}.rz`]: [[0, 0], [w, out * .22 * A], [s, -out * .6 * A], [hold, -out * .55 * A], [d, 0]],
      [`${arm}.rx`]: [[0, 0], [w, .18 * A], [s, -.72 * A], [hold, -.66 * A], [d, 0]],
      [`${fist}.sc`]: [[0, 0], [w, -.04], [s, .36 * A], [hold, .31 * A], [d, 0]],
      [`${fore}.sc`]: [[0, 0], [s, .18 * A], [hold, .15 * A], [d, 0]],
      // forearm and fist lifted off the body plane toward the camera, so a slight yaw does not flatten the arm
      [`${fore}.tz`]: [[0, 0], [s, .12 * A], [hold, .11 * A], [d, 0]],
      [`${fist}.tz`]: [[0, 0], [s, .16 * A], [hold, .14 * A], [d, 0]],
      [`${fore}.rz`]: [[0, 0], [w, -out * .34 * A], [s, out * .04], [hold, out * .03], [d, 0]],
      [`${fore}.rx`]: [[0, 0], [w, .12], [s, -.3 * A], [hold, -.28 * A], [d, 0]],
      [`${fist}.rz`]: [[0, 0], [w, -out * .1], [s, out * .06], [d, 0]],
      'root.ry': [[0, 0], [w, -yawSide * .13 * A], [s, yawSide * .15 * A], [hold, yawSide * .12 * A], [d, 0]],
      'root.tz': [[0, 0], [w, -.08 * A], [s, .32 * A], [hold, .27 * A], [d, 0]],
      'root.ty': [[0, 0], [w, -.03 * A], [s, -.05 * A], [hold, -.04 * A], [d, 0]],
      'root.rx': [[0, 0], [w, -.03], [s, .07 * A], [hold, .06 * A], [d, 0]],
      'head.rx': [[0, 0], [w, .05], [s, .1 * A], [d, 0]],
    }, face: [[0, 0], [w * .6, 1], [hold + .3, 1], [d, 0]],
    glow: [[0, 0], [w, .6], [s, 1], [hold, .8], [d, 0]], tremor: [[w * .4, w, .03 * A]],
    events: [[s, 'impact', { at: fist, s: 1.1 * A, spark: 26, flash: .6, kick: 1 }]] };
  },
  // 抬头咆哮: lean back, head thrown up, arms open, the card shakes for as long as he roars
  roar(r, A) {
    const w = .9 + r() * .3, h = w + .35, e = h + 1.3 + r() * .7, d = e + 1.4;
    return { dur: d, keys: {
      'head.rx': [[0, 0], [w, .06], [h, -.34 * A], [e, -.3 * A], [d, 0]],
      'head.rz': [[0, 0], [h, .03 * (r() - .5)], [d, 0]],
      'root.rx': [[0, 0], [w, .03], [h, -.06 * A], [e, -.05 * A], [d, 0]],
      'root.ty': [[0, 0], [w, -.025], [h, .02 * A], [e, .015], [d, 0]],
      'l_arm.rz': [[0, 0], [w, .03], [h, -.16 * A], [e, -.14 * A], [d, 0]],
      'r_arm.rz': [[0, 0], [w, -.03], [h, .16 * A], [e, .14 * A], [d, 0]],
      'l_wing.rz': [[0, 0], [h, -.04 * A], [e, -.035 * A], [d, 0]],
      'r_wing.rz': [[0, 0], [h, .04 * A], [e, .035 * A], [d, 0]],
    }, glow: [[0, 0], [w, .3], [h, 1.2], [e, 1], [d, 0]], tremor: [[h, e, .09 * A]],
    events: [[h, 'impact', { at: 'feet', s: .45 * A, dust: 22, flash: .25 }]] };
  },
  // 双臂展开: both arms rise out to the sides, hold, then fall back with a thud
  spread(r, A) {
    const w = 1.6 + r() * .4, h = w + 1 + r() * .8, d = h + .75, e = d + 1;
    return { dur: e, keys: {
      'l_arm.rz': [[0, 0], [w, -.42 * A], [h, -.4 * A], [d, 0]],
      'r_arm.rz': [[0, 0], [w, .42 * A], [h, .4 * A], [d, 0]],
      'l_fist.rz': [[0, 0], [w, -.08], [h, -.06], [d, 0]],
      'r_fist.rz': [[0, 0], [w, .08], [h, .06], [d, 0]],
      'root.rx': [[0, 0], [w, -.04 * A], [h, -.04 * A], [d, .02], [e, 0]],
      'root.ty': [[0, 0], [w, .02], [h, .02], [d, -.03 * A], [e, 0]],
      'head.rx': [[0, 0], [w, -.1 * A], [h, -.08 * A], [d, .03], [e, 0]],
      'l_wing.rz': [[0, 0], [w, -.03], [h, -.03], [d, 0]],
      'r_wing.rz': [[0, 0], [w, .03], [h, .03], [d, 0]],
      ...crouchKeys([[h, 0], [d, .5], [d + .3, .7], [e, 0]], A),
    }, glow: [[0, 0], [w, .5], [h, .6], [e, 0]],
    events: [[d - .05, 'impact', { at: 'feet', s: .55 * A, dust: 24 }]] };
  },
  look(r, A) {
    const yaw = (r() * 2 - 1) * .2 * A, pitch = (r() * 2 - 1) * .07 * A, m = .7 + r() * .4, hold = 1.2 + r() * 1.4;
    return { dur: m + hold + 1.1, keys: {
      'head.ry': [[0, 0], [m, yaw], [m + hold, yaw * .9], [m + hold + 1.1, 0]],
      'head.rx': [[0, 0], [m, pitch], [m + hold, pitch], [m + hold + 1.1, 0]],
      'root.ry': [[0, 0], [m + .3, yaw * .25], [m + hold, yaw * .2], [m + hold + 1.1, 0]],
    } };
  },
};

// summon: rumble in the window → slow rise out of the card toward the viewer → heavy landing → roar
// recall: a last look, then he sinks back into the card. Root tracks are absolute (from the rest pose).
function summonPlan(r, out) {
  const T = { rumble: 1.3, rise: 4.5, land: 4.85, roar: 5.4, end: 7.6 };
  const o = k => out[k] ?? (k === 'sc' ? 1 : 0);
  return { dur: T.end, abs: {
    'root.ty': [[0, 0], [T.rumble, -.035], [T.rise - .3, o('ty') + .06], [T.rise, o('ty') + .07], [T.land, o('ty') - .02], [T.land + .5, o('ty')]],
    'root.tz': [[0, 0], [T.rumble, -.02], [T.rise, o('tz')], [T.end, o('tz')]],
    'root.sc': [[0, 1], [T.rumble, 1], [T.rise, o('sc')], [T.end, o('sc')]],
    'root.rx': [[0, 0], [T.rumble, .03], [T.rise - .6, -.05], [T.land, .06], [T.land + .6, 0]],
  }, keys: {
    'head.rx': [[0, 0], [T.rumble, .04], [T.rise - .8, -.12], [T.land, .05], [T.roar, -.32], [T.end - .9, -.28], [T.end, 0]],
    'l_arm.rz': [[0, 0], [T.rumble, -.02], [T.rise, -.12], [T.land, -.04], [T.roar, -.15], [T.end - .9, -.13], [T.end, 0]],
    'r_arm.rz': [[0, 0], [T.rumble, .02], [T.rise, .12], [T.land, .04], [T.roar, .15], [T.end - .9, .13], [T.end, 0]],
    'l_fist.rz': [[0, 0], [T.rumble, .1], [T.land, .1], [T.end, 0]],
    'r_fist.rz': [[0, 0], [T.rumble, -.1], [T.land, -.1], [T.end, 0]],
    // landing: knees give, then push back up
    ...crouchKeys([[0, 0], [T.land - .12, 0], [T.land + .22, 1], [T.land + .75, .25], [T.roar + .4, 0]], 1),
  }, glow: [[0, 0], [T.rumble, .6], [T.rise, .5], [T.roar, 1.2], [T.end - .6, .9], [T.end, 0]],
  flash: [[0, 0], [T.rumble - .3, .35], [T.rumble + .5, .9], [T.rise - 1, .3], [T.rise, 0]],
  cam: [[0, 0], [T.rumble, .1], [T.rise, 1], [T.end, 1]],
  tremor: [[.15, T.rumble + .6, .05], [T.roar, T.end - 1, .08]],
  events: [[T.rumble + .35, 'impact', { at: 'window', s: .3, dust: 16, flash: .2 }],
    [T.land, 'impact', { at: 'feet', s: 1.2, dust: 40, spark: 10, flash: .35, kick: .6 }]] };
}

function recallPlan(out) {
  const o = k => out[k] ?? (k === 'sc' ? 1 : 0);
  return { dur: 2.8, abs: {
    'root.ty': [[0, o('ty')], [.6, o('ty') + .03], [2.6, 0]],
    'root.tz': [[0, o('tz')], [.6, o('tz')], [2.6, 0]],
    'root.sc': [[0, o('sc')], [.6, o('sc')], [2.6, 1]],
    'root.rx': [[0, 0], [.6, -.03], [2.6, 0]],
  }, keys: {}, glow: [[0, .3], [1.6, .6], [2.8, 0]], flash: [[0, 0], [1.5, 0], [2.1, .5], [2.8, 0]],
  cam: [[0, 1], [.6, 1], [2.6, 0]], tremor: [[.5, 2.3, .03]], events: [] };
}

export class Giant {
  constructor(skel, seed = 1, opts = {}) {
    this.skel = skel;
    this.r = rng(seed);
    this.t = 0;
    this.glow = 0; this.flash = 0; this.camK = 0; this.fovKick = 0; this.jolt = 0;
    this.shake = { x: 0, y: 0, vx: 0, vy: 0 };
    this.pointer = null;
    this.noise = [0, 1, 2, 3, 4, 5, 6, 7].map(i => noise1(seed * 7 + i));
    this.s = {};
    for (const b of skel.bones) {
      const [f, z, drag = 0] = SPRING[b.id] || [2, .8];
      this.s[b.id] = { w: 2 * Math.PI * f, z, drag, x: new Float32Array(6), v: new Float32Array(6), tgt: new Float32Array(6) };
    }
    // root: position / attitude / scale through a heavy spring
    const [rf, rz] = SPRING.root || [1.6, .9];
    this.R = { w: 2 * Math.PI * rf, z: rz, x: new Float32Array(7), v: new Float32Array(7), tgt: new Float32Array(7) };
    this.R.x[6] = 1;
    this.P = [0, 0, 0];               // root translation (main.js reads P[2] for the card-plane crossing)
    this.log = [];
    this.events = [];                 // drained by main.js: { kind, at, s, dust, spark, flash, kick }
    this.auto = opts.auto ?? true;
    this.mode = 'in';
    this.plan = null; this.acts = []; this.last = null; this.nextAct = 0;
    this.tremorAmp = 0;
  }

  get out() { return G.out || {}; }

  trigger(name, A = .85 + this.r() * .3, speed = 1, side) {
    if (name === 'summon' || name === 'recall') return this.toggle();
    if (name === 'punch_l' || name === 'punch_r') { side = name.slice(-1); name = 'punch'; }
    const a = BEHAVIOURS[name](this.r, A, side);
    this.acts.push({ name, a, t0: this.t, speed, fired: new Set() });
    this.last = name;
    this.log.push([+this.t.toFixed(2), name + (a.side ? '_' + a.side : ''), +A.toFixed(2)]);
    return a;
  }

  pick() {
    const W = G.weights || { punch: 3, clench: 2, roar: 2, spread: 2, look: 2 };
    const names = Object.keys(W).filter(n => n !== this.last);
    let k = this.r() * names.reduce((s, n) => s + W[n], 0), name = names[0];
    for (const n of names) { k -= W[n]; if (k <= 0) { name = n; break; } }
    this.trigger(name);
  }

  poke() { this.toggle(); }

  toggle() {
    this.acts = [];
    if (this.mode === 'in') {
      this.mode = 'out';
      this.plan = { name: 'summon', a: summonPlan(this.r, this.out), t0: this.t, fired: new Set() };
      this.nextAct = this.t + this.plan.a.dur + .4 + this.r() * .8;
    } else {
      this.mode = 'in';
      this.plan = { name: 'recall', a: recallPlan(this.out), t0: this.t, fired: new Set() };
    }
    this.log.push([+this.t.toFixed(2), this.plan.name, 1]);
  }

  step(dt) {
    const sub = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / sub;
    for (let i = 0; i < sub; i++) this.tick(h);
    this.apply();
  }

  fire(a, u, fired) {
    for (const [i, ev] of (a.events || []).entries()) if (!fired.has(i) && u >= ev[0]) {
      fired.add(i);
      const spec = { kind: ev[1], ...ev[2] };
      this.events.push(spec);
      const ang = this.r() * Math.PI * 2, s = spec.s || 0;
      this.shake.vx += Math.cos(ang) * s * .9; this.shake.vy += Math.sin(ang) * s * .9 - s * .5;
      this.jolt += s * .6;
      if (spec.flash) this.flashKick = Math.max(this.flashKick || 0, spec.flash);
      if (spec.kick) this.fovKick += spec.kick;
    }
  }

  tick(dt) {
    this.t += dt;
    const t = this.t, S = this.s, R = this.R, n = this.noise, out = this.mode === 'out', o = this.out;
    // ---- schedule
    if (this.plan && t - this.plan.t0 > this.plan.a.dur) this.plan = null;
    if (out && !this.plan && this.auto && t >= this.nextAct && !this.acts.length) {
      this.pick();
      this.nextAct = t + this.acts[0].a.dur + .5 + this.r() * 1.6;
    }
    // ---- root target: rest or out pose, or the summon / recall track
    this.scl = {};
    const base = out ? RC.map(c => o[c] ?? (c === 'sc' ? 1 : 0)) : [0, 0, 0, 0, 0, 0, 1];
    R.tgt.set(base);
    let glow = 0, flash = 0, cam = out ? 1 : 0, tremor = 0, face = 0;
    const live = out || this.plan ? 1 : 0;
    const run = (a, u, fired) => {
      for (const key in a.abs || {}) { const [, ch] = key.split('.'); R.tgt[RC.indexOf(ch)] = track(a.abs[key], u); }
      for (const key in a.keys) {
        const [bone, ch] = key.split('#')[0].split('.'), v = track(a.keys[key], u);
        if (bone === 'root') R.tgt[RC.indexOf(ch)] += v;
        else if (ch === 'sc') this.scl[bone] = (this.scl[bone] || 0) + v;   // keyed scale: follows the track directly
        else if (S[bone]) S[bone].tgt[CH.indexOf(ch)] += v;
      }
      if (a.glow) glow = Math.max(glow, track(a.glow, u));
      if (a.flash) flash = Math.max(flash, track(a.flash, u));
      if (a.cam) cam = track(a.cam, u);
      if (a.face) face = Math.max(face, track(a.face, u));
      for (const [t0, t1, amp] of a.tremor || []) if (u > t0 && u < t1) tremor = Math.max(tremor, amp * Math.sin(Math.PI * (u - t0) / (t1 - t0)));
      this.fire(a, u, fired);
    };
    if (this.plan) run(this.plan.a, t - this.plan.t0, this.plan.fired);
    this.acts = this.acts.filter(x => {
      const u = (t - x.t0) * x.speed;
      if (u > x.a.dur) return false;
      run(x.a, u, x.fired);
      return true;
    });
    // ---- idle: slow breathing, a wandering gaze, limbs never quite still
    const k = this.k = lerp(this.k ?? 0, live, Math.min(1, dt * .8));
    const breath = Math.sin(t * 2 * Math.PI / 4.6);
    R.tgt[4] += .006 * breath * k;
    this.chestSc = 1 + (.006 + .012 * k) * breath;               // the rib cage swells (weighted mesh: chest bone)
    R.tgt[1] += .03 * n[0](t * .11) * k; R.tgt[0] += .015 * n[1](t * .13 + 4) * k;
    S.head.tgt[1] += .07 * n[2](t * .17 + 8) * k; S.head.tgt[0] += .03 * n[3](t * .2 + 2) * k; S.head.tgt[2] += .015 * n[4](t * .23 + 5);
    for (const [id, sg] of [['l_arm', -1], ['r_arm', 1]]) S[id] && (S[id].tgt[2] += sg * (.015 + .012 * breath) * k + .01 * n[5](t * .19 + sg * 9) * k);
    for (const [id, sg] of [['l_wing', -1], ['r_wing', 1]]) S[id] && (S[id].tgt[2] += sg * .012 * breath * k + .008 * n[6](t * .21 + sg * 3) * k);
    if (this.pointer && out) { S.head.tgt[1] += this.pointer[0] * .1; S.head.tgt[0] += this.pointer[1] * .05; }
    // tremor: the ground shakes under him (card + camera), a little in the head too
    this.tremorAmp = lerp(this.tremorAmp, tremor, Math.min(1, dt * 8));
    if (this.tremorAmp > 1e-3) {
      const sh = this.shake, a = this.tremorAmp;
      sh.vx += (this.r() * 2 - 1) * a * 6 * dt * 60 * .12; sh.vy += (this.r() * 2 - 1) * a * 6 * dt * 60 * .12;
      S.head.tgt[2] += a * .15 * Math.sin(t * 90);
    }
    this.flashKick = Math.max(0, (this.flashKick || 0) - dt * 1.6);
    this.faceOn = lerp(this.faceOn || 0, face, Math.min(1, dt * 3));
    this.glow = lerp(this.glow, glow, Math.min(1, dt * 6));
    this.flash = Math.min(1.2, lerp(this.flash, flash, Math.min(1, dt * 8)) + 0) ;
    this.flashOut = Math.max(this.flash, this.flashKick);
    this.camK = lerp(this.camK, cam, Math.min(1, dt * 1.2));
    this.fovKick *= Math.exp(-dt * 4);
    this.jolt *= Math.exp(-dt * 5);

    // ---- springs
    for (let c = 0; c < 7; c++) {
      const a = R.w * R.w * (R.tgt[c] - R.x[c]) - 2 * R.z * R.w * R.v[c];
      R.v[c] += a * dt; R.x[c] += R.v[c] * dt;
    }
    for (const b of this.skel.bones) {
      const st = S[b.id];
      if (st.drag && b.p) { const pv = S[b.p.id].v; st.tgt[2] -= st.drag * pv[2]; }
      for (let c = 0; c < 6; c++) {
        const a = st.w * st.w * (st.tgt[c] - st.x[c]) - 2 * st.z * st.w * st.v[c];
        st.v[c] += a * dt; st.x[c] += st.v[c] * dt;
      }
      st.tgt.fill(0);
    }
    const kk = 700, c = 14, sh = this.shake;
    sh.vx += (-kk * sh.x - c * sh.vx) * dt; sh.vy += (-kk * sh.y - c * sh.vy) * dt;
    sh.x += sh.vx * dt; sh.y += sh.vy * dt;
    this.P = [R.x[3], R.x[4], R.x[5]];
  }

  apply() {
    for (const b of this.skel.bones) {
      const x = this.s[b.id].x;
      b.rx = x[0]; b.ry = x[1]; b.rz = x[2]; b.tx = x[3]; b.ty = x[4]; b.tz = x[5]; b.sc = 1 + (this.scl?.[b.id] || 0);
    }
    const chest = this.skel.byId.chest;
    if (chest) chest.sc = this.chestSc ?? 1;
    const root = this.skel.byId.root, X = this.R.x;
    [root.rx, root.ry, root.rz, root.tx, root.ty, root.tz] = X; root.sc = X[6];
    for (const id of RIGID) { const b = this.skel.byId[id]; if (b) { b.rx = b.ry = b.rz = b.tx = b.ty = b.tz = 0; } }
    for (const id in LIMB) {
      const b = this.skel.byId[id]; if (!b) continue;
      const o = this.pose?.[id];
      b.rz = o != null ? o : clampTo(b.rz, LIMB[id]);
      const l3 = LIMB3[id] || {};
      for (const ch of ['rx', 'ry', 'tz']) {
        const p = this.pose?.[`${id}.${ch}`];             // review sweep: 'bone.rx' held at an angle
        b[ch] = p != null ? p : l3[ch] ? clampTo(b[ch], l3[ch]) : 0;
      }
      b.tx = b.ty = 0;
    }
  }
}

export const KIT = 'giant';
export const ACTION_NAMES = [...Object.keys(BEHAVIOURS), 'punch_l', 'punch_r'];
