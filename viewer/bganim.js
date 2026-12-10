// Per-card background animation presets (art-window UV, v down; radii in art-window widths).
//
// Every mode is bounded: nothing accumulates with time, so the picture looks the same after an hour as after a second.
//   ring   — magic circle: the inner disc turns continuously, the lettered ring rocks back and forth. Both boundaries
//            sit exactly on the circle's own gold border lines (fitted from background.png), which are rotation-
//            invariant, so the cut is invisible. Where a rotated sample would leave the texture, the static
//            picture is used (the circles of both magicians are cut by the window).
//   flow   — nebula / smoke streaming via a two-phase flow map (no unbounded warp), faded out near the texture
//            edges and inside `protect` discs (planets keep their shape).
//   radial — energy burst: the same flow map pointing away from `center`, plus a soft brightness wave.
//   glow   — no geometry at all: energy rings travel outward and light up only green, glowing pixels (Exodia's
//            inpainted grid would wobble visibly under any warp).
// Off by default (user feedback: the background should read as depth behind a window, not move by itself — see
// viewer/window3d.js). The presets stay available: set BG_ANIM[slug] = BG_PRESETS[slug] to turn one back on.
export const BG_PRESETS = {
  'dark-magician': { mode: 'ring', center: [.5024, .4825], rIn: .3755, rOut: .533, spin: .06, rock: .1, rockHz: .07 },
  'dark-magician-girl': { mode: 'ring', center: [.4911, .5175], rIn: .3596, rOut: .5456, spin: -.06, rock: .09, rockHz: .06 },
  'blue-eyes-white-dragon': { mode: 'flow', dir: [1, -.08], amp: .03, speed: .1, noise: .7,
    protect: [[.17, .31, .31], [.45, .955, .09]] },
  'summoned-skull': { mode: 'flow', dir: [.15, -1], amp: .035, speed: .09, noise: 1.1 },
  'red-eyes-black-dragon': { mode: 'radial', center: [.5, .45], radius: .75, amp: .03, speed: .14, pulse: .1 },
  'exodia-the-forbidden-one': { mode: 'glow', center: [.5, .47], radius: .8, gain: .55, speed: .22 },
};

export const BG_ANIM = {};

const MODES = { ring: 1, flow: 2, radial: 3, glow: 4 };

// Packs a preset into the four vec4 uniforms read by the shader (uBgAnim, uBgA2, uBgA3, uBgA4).
export function bgUniforms(p) {
  const z = [0, 0, 0, 0];
  if (!p || !MODES[p.mode]) return [[0, .5, .5, .5], z, z, z];
  const m = MODES[p.mode];
  if (p.mode === 'ring') return [[m, ...p.center, p.rOut], [p.rIn, p.spin, p.rock, p.rockHz], z, z];
  if (p.mode === 'flow') {
    const [a = [0, 0, 0], b = [0, 0, 0]] = p.protect ?? [];
    return [[m, ...p.dir, p.amp], [p.speed, p.noise ?? 0, 0, 0], [...a, 0], [...b, 0]];
  }
  if (p.mode === 'radial') return [[m, ...p.center, p.radius], [p.amp, p.speed, p.pulse ?? 0, 0], z, z];
  return [[m, ...p.center, p.radius], [p.gain, p.speed, 0, 0], z, z];
}
