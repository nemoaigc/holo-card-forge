// Which way a character made of flat parts may be seen from (every card with a pixi3d config; degrees).
//   in the card    the card turns freely (CARD): he is the print in its window
//   in action      (summon, climb, recall) the view turns at most ACTION; he faces the camera exactly
//   standing       he lets the view come round to STAND, then turns himself back. While he catches up the angle never
//                  passes VIEW: past that he is held to it, so a fast drag spins the card under him, not his side to you
export const ACTION = 15, STAND = 15, VIEW = 25, CARD = 50;
const clamp = (x, a) => Math.max(-a, Math.min(a, x));

// phase: 'card' | 'action' | 'stand'
export const yawLimit = phase => phase === 'action' ? ACTION : CARD;
export const pitchLimit = (phase, flat) => flat ? 12 : phase === 'card' ? 35 : phase === 'action' ? ACTION : 16;

export class Facing {
  constructor() { this.phi = 0; this.v = 0; this.k = 0; }
  // view: the stage's yaw; k: 0 in the card … 1 clear of it; faceOn: 0..1 a strike at the viewer, squared up.
  // Returns the character's own yaw on the card (degrees); this.rel is what the camera sees.
  step(dt, view, phase, k = 1, faceOn = 0) {
    const rel = phase === 'action' ? 0 : clamp(view, STAND * (1 - faceOn)), want = rel - view;
    if (this.k < 1e-3) { this.phi = want; this.v = 0; }                    // not out yet: nothing to catch up with
    const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n, w = 2 * Math.PI * (phase === 'action' ? 2.2 : 1);
    for (let i = 0; i < n; i++) { this.v += (w * w * (want - this.phi) - 2 * w * this.v) * h; this.phi += this.v * h; }
    const seen = clamp(view + this.phi, phase === 'action' ? ACTION : VIEW);
    if (seen !== view + this.phi) { this.phi = seen - view; this.v = 0; }
    this.k = k;
    this.rel = view + this.phi * k;
    return this.phi * k;
  }
}
