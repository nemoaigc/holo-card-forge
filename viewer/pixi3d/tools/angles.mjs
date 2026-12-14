// Review stills and colour check for characters made of flat parts (facing.js, rig.js relief). Same env as climb.mjs.
//   node viewer/pixi3d/tools/angles.mjs views <outdir> [--card slug] [--mode climb] [--w 700 --h 900]
//        standing, with the stage dragged to 0, ±15°, ±25°, ±50°: v<yaw>_now.png as the drag lands (he is held to 25°),
//        v<yaw>_settled.png after he has turned himself back (15°). angles.json: what the camera saw each frame.
//   node viewer/pixi3d/tools/angles.mjs tone <outdir> [--card slug]
//        head-on, the card at rest and the character out with every joint at rest: lit.png, and paint.png = the same
//        frame with the painted colours unlit; prints the mean CIE76 ΔE over the character (the print it should match)
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT || 'playwright-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8802';
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i < 0 ? d : args[i + 1]; };
const [what, out] = args, CARD = opt('card', 'obelisk-the-tormentor'), MODE = opt('mode', '');
mkdirSync(out, { recursive: true });
const browser = await pw.chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] });
async function open(extra = '', dpr = 1) {
  const page = await browser.newPage({ viewport: { width: Number(opt('w', 700)), height: Number(opt('h', 900)) }, deviceScaleFactor: dpr });
  page.on('pageerror', e => console.error('page:', e.message));
  await page.goto(`${BASE}/viewer/pixi3d/?capture=1&dpr=${dpr}&seed=7${MODE ? `&mode=${MODE}` : ''}&card=${CARD}${extra}`);
  await page.waitForFunction(() => window.captureReady || window.captureError, null, { timeout: 60000 });
  await page.evaluate(() => { cap.auto(false); cap.poke(); });
  return page;
}
const shot = (page, name) => page.screenshot({ path: path.join(out, `${name}.png`) });

if (what === 'views') {
  const page = await open(), log = {};
  await page.evaluate(m => cap.step(1 / 60, m ? 720 : 560), MODE);
  for (const yaw of [0, -15, 15, -25, 25, -50, 50]) {
    await page.evaluate(() => { cap.setRot(0, 0); cap.step(1 / 60, 120); });
    log[yaw] = await page.evaluate(yaw => {
      const seen = [];
      for (let i = 1; i <= 18; i++) { cap.setRot(0, yaw * i / 18); cap.step(1 / 60, 1); seen.push(cap.facing.rel); }   // a .3 s drag
      return { max: Math.max(...seen.map(Math.abs)) };
    }, yaw);
    await shot(page, `v${yaw}_now`);
    log[yaw].settled = await page.evaluate(() => { cap.step(1 / 60, 120); return cap.facing.rel; });
    await shot(page, `v${yaw}_settled`);
  }
  writeFileSync(path.join(out, 'angles.json'), JSON.stringify(log, null, 1));
  console.log(JSON.stringify(log));
} else if (what === 'tone') {
  const page = await open();
  const res = {};
  const compare = async name => {
    const grab = async k => (await shot(page, `${name}_${k}`), (await page.screenshot()).toString('base64'));
    const lit = await grab('lit');
    await page.evaluate(() => { cap.monster(false); cap.step(0, 1); });
    const bg = await grab('bg');
    await page.evaluate(() => { cap.monster(true); cap.paint(true); cap.step(0, 1); });
    const paint = await grab('paint');
    await page.evaluate(() => { cap.paint(false); cap.step(0, 1); });
    res[name] = await page.evaluate(async imgs => {
      const [a, b, p] = await Promise.all(imgs.map(async s => {
        const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode();
        const c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
        const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data;
      }));
      const lab = (d, i) => {
        const l = [0, 1, 2].map(k => { const v = d[i + k] / 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; });
        const f = v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116;
        const x = f((.4124 * l[0] + .3576 * l[1] + .1805 * l[2]) / .9505), y = f(.2126 * l[0] + .7152 * l[1] + .0722 * l[2]), z = f((.0193 * l[0] + .1192 * l[1] + .9505 * l[2]) / 1.089);
        return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
      };
      let n = 0, sum = 0; const m = [0, 0, 0];
      for (let i = 0; i < a.length; i += 4) {
        if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) < 24) continue;
        const A = lab(a, i), P = lab(p, i);
        for (let k = 0; k < 3; k++) m[k] += A[k] - P[k];
        sum += Math.hypot(A[0] - P[0], A[1] - P[1], A[2] - P[2]); n++;
      }
      return { pixels: n, deltaE: +(sum / n).toFixed(2), dLab: m.map(v => +(v / n).toFixed(2)) };
    }, [lit, bg, paint]);
  };
  await page.evaluate(() => { cap.motion.poke(); cap.setRot(0, 0); });      // straight back in: the print in its window
  await page.evaluate(() => cap.step(1 / 60, 300));
  await compare('rest');
  await page.evaluate(() => { cap.poke(); cap.step(1 / 60, 600); });
  await compare('out');
  writeFileSync(path.join(out, 'tone.json'), JSON.stringify(res, null, 1));
  console.log(CARD, JSON.stringify(res));
}
await browser.close();
