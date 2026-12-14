// Review of hands, wrists and elbows (or any joint): no fold, no squashed or stretched paint, at any moment.
// Same env as climb.mjs.
//   node viewer/pixi3d/tools/hands.mjs <outdir> [--card slug] [--planes arm_l,arm_r] [--spots name:bone:X:Y,…]
//        [--times 2.7,3.1,…] [--acts punch_l:1.45,…] [--r 110] [--noshots]
// strain.json: every 1/60 s of the summon and every behaviour, the least / most any painted triangle is scaled.
// <name>_<t>.png: 2× crops that follow the spots at --times (seconds after the click) and inside --acts.
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT || 'playwright-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8802';
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i < 0 ? d : args[i + 1]; };
const out = args[0], CARD = opt('card', 'obelisk-the-tormentor'), GIANT = CARD.startsWith('obelisk');
const PLANES = opt('planes', GIANT ? 'arm_l,arm_r' : 'arm_fore,arm_up,arm,shin,foot').split(',');
const SPOTS = opt('spots', GIANT ? 'handL:l_fist:255:950,elbowL:l_fore:150:575,handR:r_fist:945:950,elbowR:r_fore:900:570' : 'claw:arm2:980:800,elbow:arm2:905:825,foot:foot_b:110:1170')
  .split(',').map(s => { const [n, b, x, y] = s.split(':'); return [n, b, +x, +y]; });
const TIMES = opt('times', GIANT ? '2.4,2.7,3.0,3.2,3.6,4.3,5.1,5.75,6.3,6.6,7.1,7.5,8.0,8.6,9.2,9.8' : '0.5,0.9,1.4,2,3').split(',').map(Number);
const ACTS = opt('acts', GIANT ? 'punch_l:1.2,punch_l:1.6,punch_r:1.2,punch_r:1.6,clench:2.1,spread:1.9' : 'grab:0.45,grab:0.8,roar:0.7,kick:0.6').split(',').map(s => { const [n, t] = s.split(':'); return [n, +t]; });
const R = Number(opt('r', 110)), SHOTS = !args.includes('--noshots');
mkdirSync(out, { recursive: true });
const browser = await pw.chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] });
const page = await browser.newPage({ viewport: { width: 700, height: 900 }, deviceScaleFactor: 2 });
page.on('pageerror', e => console.error('page:', e.message));
await page.goto(`${BASE}/viewer/pixi3d/?capture=1&dpr=2&seed=7${GIANT ? '&mode=climb' : ''}&card=${CARD}`);
await page.waitForFunction(() => window.captureReady || window.captureError, null, { timeout: 60000 });
const rows = [];
const run = (secs, tag) => page.evaluate(([n, planes, tag]) => {
  const o = [];
  if (tag !== window.__tag) { window.__tag = tag; window.__f = 0; }
  for (let i = window.__f; n > 0; n--, i = window.__f += 1) {
    cap.step(1 / 60, 1);
    if (cap.strain) for (const p of planes) o.push({ tag, i, p, ...cap.strain(p) });
  }
  return o;
}, [Math.round(secs * 60), PLANES, tag]).then(o => rows.push(...o));
const shoot = async label => {
  if (SHOTS) for (const [name, bone, X, Y] of SPOTS) {
    const [x, y] = await page.evaluate(([b, X, Y]) => cap.screen(b, X, Y), [bone, X, Y]);
    const cx = Math.max(R, Math.min(700 - R, x)), cy = Math.max(R, Math.min(900 - R, y));
    await page.screenshot({ path: path.join(out, `${name}_${label}.png`), clip: { x: cx - R, y: cy - R, width: 2 * R, height: 2 * R } });
  }
};
await page.evaluate(() => { cap.auto(false); cap.setRot(0, 0); cap.poke(); });
let t = 0;
for (const T of TIMES) { await run(T - t, 'summon'); t = T; await shoot(T.toFixed(2)); }
await run(Math.max(0, 12.5 - t), 'summon');
const names = [...new Set(ACTS.map(a => a[0]).concat(GIANT ? ['roar', 'stride', 'look'] : ['swish', 'look']))];
for (const n of names) {
  await page.evaluate(n => cap.trigger(n), n);
  let u = 0;
  for (const [, T] of ACTS.filter(a => a[0] === n)) { await run(T - u, n); u = T; await shoot(`${n}_${T.toFixed(2)}`); }
  await run(6 - u, n);
}
const sum = {};
for (const r of rows) {
  const s = sum[`${r.tag} ${r.p}`] ??= { min: 9, max: 0, folded: 0, bad: 0 };
  if (r.min < s.min) Object.assign(s, { min: +r.min.toFixed(2), minT: +(r.i / 60).toFixed(2), minAt: r.minAt });
  if (r.max > s.max) Object.assign(s, { max: +r.max.toFixed(2), maxAt: r.maxAt });
  if (r.min <= 0) s.folded++;
  s.bad = Math.max(s.bad, +(r.bad / r.n).toFixed(3));
}
writeFileSync(path.join(out, 'strain.json'), JSON.stringify(sum, null, 1));
for (const k in sum) console.log(k, JSON.stringify(sum[k]));
await browser.close();
