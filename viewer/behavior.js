// Lightweight behaviour system for pop-out monsters (viewer/popout.js).
//
// The pose is a pure function of time: a seeded scheduler lays out clips on a timeline (random gaps, random
// choice that avoids repeating the last clip, random amplitude/intensity/duration/frequency), and every clip
// contributes additive, enveloped deltas to named bones. Idle motion (breathing, smooth noise) runs underneath,
// so clips blend in and out instead of snapping. Being a function of t keeps fixed-time screenshots (?t=)
// reproducible; ?seed=<n> fixes the timeline, otherwise every page load gets a new one.
//
// Pose format: { bones: { <id>: { rot (deg), tx, ty (art px), s (scale delta), dz (css px at a 440 px card) } },
//                wing: { f (flap value added to the curve), amp, phase } }

const EASE = { linear: u => u, in: u => u*u*u, out: u => 1 - (1 - u)**3, inout: u => u*u*(3 - 2*u) };

// Non-looping keyframes [[u, v, ease], …] over u ∈ [0, 1].
export function keys(K, u) {
  if (u <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) {
    const [u0, v0, e] = K[i], [u1, v1] = K[i + 1];
    if (u <= u1) return v0 + (v1 - v0)*EASE[e || 'inout']((u - u0)/Math.max(u1 - u0, 1e-6));
  }
  return K[K.length - 1][1];
}

export function rng(seed) {                            // mulberry32
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0)/4294967296;
  };
}

// Smooth 1D value noise in [-1, 1], one channel per integer id.
function noise(seed, id, x) {
  const h = n => { const s = Math.sin((n + id*97.13 + seed*.0137)*127.1)*43758.5453; return (s - Math.floor(s))*2 - 1; };
  const i = Math.floor(x), f = x - i, w = f*f*(3 - 2*f);
  return h(i)*(1 - w) + h(i + 1)*w;
}
const fbm = (seed, id, x) => noise(seed, id, x)*.65 + noise(seed, id + 31, x*2.1)*.35;

function add(P, bone, k, v) {
  const b = P.bones[bone] ??= { rot: 0, tx: 0, ty: 0, s: 0, dz: 0 };
  b[k] += v;
}

// ---------- per-card repertoires ----------
// Each clip: weight (choice probability), dur [min, max] s, apply(P, u, amp, clip) with u ∈ [0, 1].
// `amp` is the random intensity (0.65–1.25); clip.r holds extra per-instance random numbers.
const LUNGE_Z = 95;

export const REPERTOIRE = {
  'blue-eyes-white-dragon': {
    idle(P, t, seed) {
      const br = Math.sin(t*1.55);
      add(P, 'root', 'ty', -2.5*br); add(P, 'root', 's', .006*br); add(P, 'root', 'dz', 3*br);
      add(P, 'neck', 'rot', 2.2*fbm(seed, 1, t*.35)); add(P, 'neck', 'dz', 8*fbm(seed, 2, t*.3));
      add(P, 'head', 'rot', 2*fbm(seed, 3, t*.5));
      add(P, 'tail', 'rot', 4*fbm(seed, 4, t*.4));
      add(P, 'arm', 'rot', 2*fbm(seed, 5, t*.45));
      P.wing.amp += .22 + .08*fbm(seed, 6, t*.2);      // slow flutter
    },
    clips: {
      roar: { weight: 3, dur: [1.8, 2.6], apply(P, u, a, c) {
        add(P, 'neck', 'rot', a*keys([[0, 0], [.18, -6, 'in'], [.36, 9, 'out'], [.78, 7], [1, 0]], u));
        add(P, 'neck', 'dz', a*keys([[0, 0], [.18, -12, 'in'], [.36, 55, 'out'], [.78, 45], [1, 0]], u));
        add(P, 'head', 'rot', a*keys([[0, 0], [.2, 3], [.4, -11, 'out'], [.78, -8], [1, 0]], u));
        add(P, 'head', 'dz', a*keys([[0, 0], [.36, 30, 'out'], [.78, 24], [1, 0]], u));
        add(P, 'arm', 'dz', a*keys([[0, 0], [.3, 0], [.46, 30, 'out'], [.8, 22], [1, 0]], u));
        add(P, 'arm', 'rot', a*keys([[0, 0], [.46, 7, 'out'], [.8, 5], [1, 0]], u));
        add(P, 'root', 'dz', a*keys([[0, 0], [.36, 16], [1, 0]], u));
        const shake = keys([[0, 0], [.38, 0], [.45, 1], [.72, 1], [.8, 0], [1, 0]], u);   // roar tremor
        add(P, 'head', 'tx', shake*2.2*Math.sin(u*190 + c.r[0]*9)); add(P, 'head', 'ty', shake*1.8*Math.sin(u*230));
        P.wing.f += a*keys([[0, 0], [.3, -.5], [.6, -.35], [1, 0]], u);                  // wings rise with the roar
      } },
      flap: { weight: 3, dur: [2.4, 4.4], apply(P, u, a, c) {
        const env = keys([[0, 0], [.12, 1], [.85, 1], [1, 0]], u);
        const phase = c.t*(.55 + .35*c.r[1]);
        P.wing.flap = { amp: env*(.85 + .4*a), phase };
        add(P, 'root', 'dz', env*10*a);
        add(P, 'root', 'ty', -env*7*a*Math.sin(2*Math.PI*(phase - .3)));   // each downstroke lifts the body
      } },
      tail: { weight: 2, dur: [1.4, 2.2], apply(P, u, a) {
        add(P, 'tail', 'rot', a*keys([[0, 0], [.22, -9], [.48, 12], [.74, -6], [1, 0]], u));
        add(P, 'tail', 'dz', a*keys([[0, 0], [.48, 25], [1, 0]], u));
        add(P, 'neck', 'rot', a*keys([[0, 0], [.48, -2.5], [1, 0]], u));
      } },
      lunge: { weight: .6, dur: [1.7, 2.2], apply(P, u, a) {
        const z = keys([[0, 0], [.08, -.08, 'inout'], [.26, 1, 'out'], [.5, .92], [.78, -.06, 'inout'], [.9, .03], [1, 0]], u);
        add(P, 'root', 'dz', z*LUNGE_Z*a); add(P, 'root', 's', z*.05*a);
        add(P, 'neck', 'dz', z*22*a); add(P, 'neck', 'rot', z*5*a); add(P, 'head', 'rot', -z*6*a);
        add(P, 'arm', 'dz', z*18*a);
        P.wing.f += -.9*a*keys([[0, 0], [.2, 1], [.55, 1], [.8, 0], [1, 0]], u);
      } },
    },
  },
  'dark-magician': {
    idle(P, t, seed) {
      const br = Math.sin(t*1.4);
      add(P, 'root', 'ty', -1.6*br); add(P, 'root', 's', .005*br); add(P, 'root', 'dz', 3*br);
      add(P, 'torso', 'rot', .8*fbm(seed, 1, t*.3)); add(P, 'torso', 'dz', 6*fbm(seed, 2, t*.25));
      add(P, 'head', 'rot', 1.6*fbm(seed, 3, t*.4));
      add(P, 'padL', 'rot', 1.6*fbm(seed, 4, t*.7)); add(P, 'padR', 'rot', -1.6*fbm(seed, 5, t*.65));
      add(P, 'staff', 'rot', 1.2*fbm(seed, 6, t*.35));
    },
    clips: {
      raise: { weight: 3, dur: [2, 3], apply(P, u, a) {
        const k = keys([[0, 0], [.12, .08], [.34, 1, 'out'], [.7, .9], [1, 0]], u);
        add(P, 'staff', 'rot', -15*a*k); add(P, 'hands', 'ty', -30*a*k); add(P, 'hands', 'dz', 35*a*k);
        add(P, 'staff', 'dz', 25*a*k); add(P, 'head', 'rot', -2.5*a*k); add(P, 'torso', 'dz', 12*a*k);
      } },
      lean: { weight: 3, dur: [1.6, 2.6], apply(P, u, a) {
        const k = keys([[0, 0], [.35, 1, 'out'], [.72, .88], [1, 0]], u);
        add(P, 'torso', 'dz', 50*a*k); add(P, 'torso', 'rot', 2.5*a*k); add(P, 'torso', 's', .025*a*k);
        add(P, 'head', 'dz', 18*a*k); add(P, 'head', 'rot', 3*a*k);
      } },
      cape: { weight: 2, dur: [1.4, 2.2], apply(P, u, a, c) {
        const k = keys([[0, 0], [.28, 1, 'out'], [.65, .75], [1, 0]], u);
        const fl = Math.sin(c.t*11 + c.r[0]*6)*.25;
        add(P, 'padL', 'rot', (13 + 13*fl)*a*k); add(P, 'padR', 'rot', -(12 - 12*fl)*a*k);
        add(P, 'padL', 'dz', 25*a*k); add(P, 'padR', 'dz', 25*a*k);
        add(P, 'padL', 'ty', -8*a*k); add(P, 'padR', 'ty', -8*a*k);
      } },
      lunge: { weight: .6, dur: [1.7, 2.2], apply(P, u, a) {
        const z = keys([[0, 0], [.08, -.08], [.26, 1, 'out'], [.5, .92], [.78, -.06], [.9, .03], [1, 0]], u);
        add(P, 'root', 'dz', z*LUNGE_Z*a); add(P, 'root', 's', z*.035*a);
        add(P, 'torso', 'dz', z*15*a); add(P, 'staff', 'rot', -z*8*a); add(P, 'hands', 'dz', z*25*a);
        add(P, 'padL', 'rot', z*8*a); add(P, 'padR', 'rot', -z*8*a);
      } },
    },
  },
};

// Timeline of clips for one card. `poke(t)` schedules a lunge now (hover/click).
export function createBehavior(slug, seed = (Math.random()*2**32) >>> 0) {
  const R = REPERTOIRE[slug];
  if (!R) return null;
  const next = rng(seed);
  const names = Object.keys(R.clips);
  const events = [];
  let cursor = .8 + next()*1.2, last = null;

  function schedule(until) {
    while (cursor < until) {
      const pool = names.filter(n => n !== last);
      const total = pool.reduce((s, n) => s + R.clips[n].weight, 0);
      let x = next()*total, name = pool[0];
      for (const n of pool) { x -= R.clips[n].weight; if (x <= 0) { name = n; break; } }
      const C = R.clips[name];
      const dur = C.dur[0] + (C.dur[1] - C.dur[0])*next();
      events.push({ name, start: cursor, dur, amp: .65 + .6*next(), r: [next(), next(), next()] });
      last = name;
      cursor += dur*(.7 + .25*next()) + .3 + next()*2.2;   // may overlap the tail of the previous clip
    }
  }

  return {
    seed,
    poke(t) {
      if (events.some(e => e.name === 'lunge' && t >= e.start && t < e.start + e.dur)) return;
      events.push({ name: 'lunge', start: t, dur: 1.9, amp: 1, r: [next(), next(), next()], poked: true });
    },
    pose(t, anim = true) {
      const P = { bones: {}, wing: { f: 0, amp: 0, phase: t*.45, flap: null } };
      if (!anim) return P;
      schedule(t + 1);
      R.idle(P, t, seed % 1000);
      const active = [];
      for (const e of events) {
        if (t < e.start || t >= e.start + e.dur) continue;
        R.clips[e.name].apply(P, (t - e.start)/e.dur, e.amp, { r: e.r, t: t - e.start });
        active.push(e.name);
      }
      P.active = active;
      return P;
    },
    events,
  };
}
