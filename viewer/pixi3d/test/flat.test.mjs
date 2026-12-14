// The rules for characters made of flat painted parts, checked over every card config in cards/pixi3d.
//   node --test viewer/pixi3d/test/flat.test.mjs
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { Climb, configure as configureClimb } from '../src/climb.js';
import { ACTION, Facing, pitchLimit, STAND, VIEW, yawLimit } from '../src/facing.js';
import { Giant, configure as configureGiant } from '../src/giant.js';
import { xform } from '../src/ik.js';
import { configure as configureFlyer, Motion } from '../src/motion.js';
import { configure as configureRig, makeSpace, makeVolume, PLANES, press, PRESS, Skeleton } from '../src/rig.js';

const DIR = new URL('../../../cards/pixi3d/', import.meta.url);
const CARDS = readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => [f.slice(0, -5), JSON.parse(readFileSync(new URL(f, DIR), 'utf8')).viewer]);
// card geometry (px) as pipeline/pixi3d_layers.py writes it; the layers themselves are not in the repository
const META = { space: [2299, 2342], offset: [671, 251], window: [149.87, 341.16, 1205.21, 1397.66], art_rect: [193, 421, 958, 976], card: [1352, 1976] };

function rig(v) { configureRig(v); const space = makeSpace(META); return [new Skeleton(space), space]; }
// no bone's depth may depend on where in its plane a point lies
function assertFlat(skel, at) {
  for (const b of skel.bones) {
    const r = b.world.r;
    assert.ok(Math.abs(r[6]) < 1e-6 && Math.abs(r[7]) < 1e-6 && r[8] > 0, `${b.id} left its plane at ${at}`);
  }
}

test('leaning shortens a part by its cosine, 10% at most', () => {
  assert.equal(press(0), 1);
  assert.ok(Math.abs(press(.2) - Math.cos(.2)) < 1e-3);
  for (let a = -3; a <= 3; a += .05) assert.ok(press(a) >= 1 - PRESS && press(a) <= 1);
});

for (const [slug, v] of CARDS) test(`${slug}: no part ever turns out of its plane`, () => {
  const [skel, space] = rig(v);
  const run = (m, secs, each) => { for (let i = 0; i < secs * 60; i++) { m.step(1 / 60); skel.update(); assertFlat(skel, `${(i / 60).toFixed(2)} s`); each?.(); } };
  if (v.motion === 'giant') {
    configureGiant(v);
    const g = new Giant(skel, 3);
    g.poke(); run(g, 60); g.poke(); run(g, 4);
    for (const a of ['punch_l', 'punch_r', 'roar', 'spread', 'stride', 'clench', 'look']) { g.mode = 'out'; g.auto = false; g.trigger(a, 1.2); run(g, 6); }
  } else {
    configureFlyer(v);
    const m = new Motion(skel, 3);
    m.poke(); run(m, 60); m.poke(); run(m, 4);
  }
  for (const b of skel.bones) { b.rx = 1.2; b.ry = -.9; b.rz = .4; }        // and whatever a config asks for
  skel.update(); assertFlat(skel, 'forced lean');
  if (!v.climb) return;
  configureClimb(v);
  const c = new Climb(skel, 3, space);
  const lip = c.y0 - c.hole.B;
  c.start();
  run(c, 20, () => {
    if (!c.shaft) return;
    const forward = c.y0 - c.box.foot;
    const soles = Math.min(...['l_foot', 'r_foot'].map(id => xform(skel.byId[id].world, skel.byId[id].pivot)[1])) - .32 - c.depth;
    if (forward > lip) assert.ok(soles > -.09, `he wades through the card at ${c.u.toFixed(2)} s (${soles.toFixed(2)})`);
  });
  assert.equal(c.phase, 'out');
});

test('hands, forearms and upper arms are rigid pieces that overlap at the joint', () => {
  const v = CARDS.find(c => c[0].startsWith('obelisk'))[1];
  const inside = (P, [x, y]) => P.reduce((c, [xi, yi], i) => { const [xj, yj] = P.at(i - 1); return (yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi ? !c : c; }, false);
  configureRig(v);
  for (const side of ['l', 'r']) {
    const of = b => PLANES.find(p => p.id === `arm_${side}:${side}_${b}`);
    const head = b => v.bones.find(x => x[0] === `${side}_${b}`)[2];
    for (const [a, b] of [['arm', 'fore'], ['fore', 'fist']]) {
      assert.deepEqual(of(b).bones, [`${side}_${b}`]);
      assert.ok(inside(of(a).poly, head(b)) && inside(of(b).poly, head(b)), `${side} ${b} joint is covered by both pieces`);
    }
  }
});

test('the character faces the camera in action and never shows its side', () => {
  assert.equal(yawLimit('action'), ACTION);
  assert.ok(pitchLimit('action', false) <= ACTION && pitchLimit('action', true) <= ACTION && pitchLimit('stand', false) <= VIEW);
  const f = new Facing();
  const run = (secs, view, phase, seen = []) => { for (let i = 0; i < secs * 60; i++) { f.step(1 / 60, view(i / 60), phase); seen.push(Math.abs(f.rel)); } return Math.max(...seen); };
  assert.ok(run(3, t => 15 * Math.sin(t * 2), 'action') < 4);
  assert.ok(run(3, t => 50 * Math.sin(t * 6), 'stand') <= VIEW + 1e-6);      // flung about
  run(2, () => 50, 'stand');
  assert.ok(Math.abs(f.rel - STAND) < .1);                                   // he has turned himself back
  run(2, () => 10, 'stand');
  assert.ok(Math.abs(f.rel - 10) < .1);                                      // small turns show
  run(1.5, () => 10, 'action');
  assert.ok(Math.abs(f.rel) < .1);
});

test('a part is full in the middle and thins out to its edge', () => {
  const w = 400, h = 400, alpha = new Uint8Array(w * h);
  for (let y = 40; y < 360; y++) for (let x = 40; x < 360; x++) alpha[y * w + x] = 255;
  const f = makeVolume(alpha, w, h, { radius: 130 });
  assert.ok(f(200, 200) > .95);
  assert.ok(f(42, 200) < .4);
  // what a lean slides the paint by has no steep rim: at full slide (.35) it moves neighbours by far less than their distance
  const s = 2 / 1352;
  for (let x = 44; x < 356; x += 8) assert.ok(Math.abs(f.gentle(x + 8, 200) - f.gentle(x, 200)) * .06 * .35 / (8 * s) < .15);
  let last = 0;
  for (let x = 42; x <= 170; x += 8) { const t = f(x, 200); assert.ok(t >= last - 1e-6); last = t; }
});
