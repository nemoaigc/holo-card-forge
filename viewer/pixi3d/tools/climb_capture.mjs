// Review renders for the climb-out mode (?mode=climb). Needs `playwright` or `playwright-core` and a Chromium.
//   node viewer/pixi3d/tools/climb_capture.mjs video <outdir> [--tilt] [--dpr 1] [--fps 30] [--card slug]
//        still card 0.4 s → click → climb → 2.5 s breathing. --tilt: the card yaws ±24° (pitch ±6°) the whole time.
//   node viewer/pixi3d/tools/climb_capture.mjs stills <outdir> [--frames 0,3,6] [--rot 0,0] [--dpr 2]   one frame each
//   node viewer/pixi3d/tools/climb_capture.mjs perf [--renderer webgl]       fps while replaying: 2× DPR, then 4× CPU
// Env: BASE (default http://127.0.0.1:8801), CHROME, PLAYWRIGHT (module path).
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT || 'playwright-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8801';
const args = process.argv.slice(2);
const flag = k => args.includes(`--${k}`);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i < 0 ? d : args[i + 1]; };
const mode = args[0];
const CARD = opt('card', 'obelisk-the-tormentor');
const browser = await pw.chromium.launch({ executablePath: process.env.CHROME || undefined,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] });

async function open(w, h, dpr, extra = '') {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  page.on('pageerror', e => console.error('page:', e.message));
  await page.goto(`${BASE}/viewer/pixi3d/?card=${CARD}&mode=climb&renderer=${opt('renderer', 'webgpu')}${extra}`);
  await page.waitForFunction(() => window.captureReady || window.__fps, null, { timeout: 90000 });
  return page;
}
const pad = n => String(n).padStart(4, '0');

if (mode === 'video') {
  const out = args[1], fps = Number(opt('fps', 30)), dpr = Number(opt('dpr', 1)), tilt = flag('tilt');
  mkdirSync(out, { recursive: true });
  const page = await open(Number(opt('w', 720)), Number(opt('h', 960)), dpr, `&capture=1&dpr=${dpr}`);
  const total = await page.evaluate(() => cap.fade + cap.total / cap.fps);
  const secs = .4 + total + 2.5, n = Math.round(secs * fps), sub = Math.max(1, Math.round(60 / fps));
  for (let f = 0; f < n; f++) {
    const t = f / fps;
    if (Math.abs(t - .4) < .5 / fps) await page.evaluate(() => cap.play());
    await page.evaluate(([t, tilt, sub, fps]) => {
      if (tilt) cap.setRot(6 * Math.sin(2 * Math.PI * t / 3.1), 24 * Math.sin(2 * Math.PI * t / 2.4));
      cap.step(1 / (fps * sub), sub);
    }, [t, tilt, sub, fps]);
    await page.screenshot({ path: path.join(out, `f${pad(f)}.png`) });
  }
  console.log(JSON.stringify({ frames: n, secs, climb: total }));
} else if (mode === 'stills') {
  const out = args[1], dpr = Number(opt('dpr', 2));
  mkdirSync(out, { recursive: true });
  const page = await open(Number(opt('w', 720)), Number(opt('h', 960)), dpr, `&capture=1&dpr=${dpr}`);
  const [rx, ry] = opt('rot', '0,0').split(',').map(Number);
  for (const k of opt('frames', '0').split(',').map(Number)) {
    await page.evaluate(([k, rx, ry]) => { cap.show(k); cap.setRot(rx, ry); cap.step(1 / 60, 2); }, [k, rx, ry]);
    await page.screenshot({ path: path.join(out, `k${String(k).padStart(2, '0')}_${rx}_${ry}.png`) });
  }
} else if (mode === 'perf') {
  for (const [label, w, h, dpr, rate] of [['desktop 1280×900 @2x', 1280, 900, 2, 1], ['phone 390×844 @2x', 390, 844, 2, 1], ['phone 390×844 @2x, 4× CPU', 390, 844, 2, 4]]) {
    const page = await open(w, h, dpr, '&loop=1');
    const cdp = await page.context().newCDPSession(page);
    if (rate > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    await page.waitForTimeout(1500);
    const r = await page.evaluate(() => new Promise(ok => {
      const ts = []; let last = performance.now();
      const tick = now => { ts.push(now - last); last = now; if (ts.length < 360) requestAnimationFrame(tick); else ok(ts); };
      requestAnimationFrame(tick);
    }));
    r.sort((a, b) => a - b);
    const mean = r.reduce((s, x) => s + x, 0) / r.length;
    const info = await page.evaluate(() => [document.body.dataset.renderer, window.__prof.ms.toFixed(2), window.__verts, window.__texMB.toFixed(1) + ' MB ' + window.__texFormat]);
    console.log(`${label}: ${(1000 / mean).toFixed(1)} fps, p95 ${r[Math.floor(r.length * .95)].toFixed(1)} ms, renderer ${info[0]}, JS ${info[1]} ms/frame, ${info[2]} verts, frame textures ${info[3]}`);
    await page.close();
  }
}
await browser.close();
