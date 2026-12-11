// Sparse screen-space particles over the 3D view: dust that rises and spreads where the giant lands, light motes
// where a strike connects. Positions live in world space and are projected every frame, so they stay put when
// the card tilts. Kept small and few on purpose (≤ 160 alive).
import { Container, Sprite, Texture } from 'pixi.js';

function softDot(size = 64) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d'), r = size / 2;
  const grd = g.createRadialGradient(r, r, 0, r, r, r);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(.35, 'rgba(255,255,255,.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return Texture.from(c);
}

const KINDS = {
  // world units / s; size in CSS px; life in s
  dust: { tint: [0x9a8f80, 0x7d7468, 0xb3a796], alpha: .42, size: [16, 46], life: [1.4, 2.6], speed: [.12, .45], up: [.08, .3], drag: 1.6, rise: .05, blend: 'normal' },
  spark: { tint: [0xffe2b0, 0xffc27a, 0xfff3d8], alpha: .95, size: [3, 9], life: [.45, 1], speed: [.4, 1.3], up: [-.2, .5], drag: 2.4, rise: -.3, blend: 'add' },
};

export class Particles {
  constructor(stage, dpr = 1, max = 160) {
    this.layer = new Container();
    stage.addChild(this.layer);
    this.tex = softDot();
    this.list = [];
    this.max = max;
    this.seed = 1234567;
  }

  rnd() { this.seed = (this.seed * 1664525 + 1013904223) >>> 0; return this.seed / 4294967296; }

  burst(kind, at, n, strength = .5) {
    const K = KINDS[kind], R = () => this.rnd(), lerp = ([a, b]) => a + (b - a) * R();
    for (let i = 0; i < n && this.list.length < this.max; i++) {
      const s = new Sprite(this.tex);
      s.anchor.set(.5);
      s.tint = K.tint[Math.floor(R() * K.tint.length)];
      s.blendMode = K.blend;
      this.layer.addChild(s);
      const a = R() * Math.PI * 2, sp = lerp(K.speed) * (.6 + strength * .6);
      this.list.push({ s, K, p: [at[0] + (R() - .5) * .12, at[1] + (R() - .2) * .05, at[2] + (R() - .5) * .1],
        v: [Math.cos(a) * sp, lerp(K.up) * (.5 + strength), Math.sin(a) * sp * .5], t: 0, life: lerp(K.life), size: lerp(K.size) * (.7 + strength * .4) });
    }
  }

  update(dt, toScreen) {
    this.list = this.list.filter(q => {
      q.t += dt;
      if (q.t > q.life) { q.s.destroy(); return false; }
      const d = Math.exp(-q.K.drag * dt);
      q.v[0] *= d; q.v[2] *= d; q.v[1] = q.v[1] * d + q.K.rise * dt;
      for (let i = 0; i < 3; i++) q.p[i] += q.v[i] * dt;
      const [x, y] = toScreen(q.p), u = q.t / q.life;
      q.s.position.set(x, y);
      const grow = q.K === KINDS.dust ? 1 + u * 1.4 : 1 - u * .5;
      q.s.width = q.s.height = q.size * grow;
      q.s.alpha = q.K.alpha * Math.min(1, q.t / .12) * (1 - u) * (1 - u * .3);
      return true;
    });
  }
}
