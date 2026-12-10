// Review renders for viewer/pixi3d (needs `playwright` or `playwright-core` and a Chromium; not used by the page).
//
//   node viewer/pixi3d/tools/capture.mjs frames <outdir> [--spine] [--finish secret|common]   9 s @ 10 fps, rotY −20° → +20° → −20°
//   node viewer/pixi3d/tools/capture.mjs side <out.png> [--summon]                             rotY −45°
//   node viewer/pixi3d/tools/capture.mjs perf [--spine] [--summoned] [--renderer webgl]                                        fps: 2× DPR, then 4× CPU throttle
//
// Env: BASE (default http://127.0.0.1:8796), CHROME (Chromium executable), PLAYWRIGHT (module path).
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT || 'playwright-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8796';
const args = process.argv.slice(2);
const flag = k => args.includes(`--${k}`);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i < 0 ? d : args[i + 1]; };
const mode = args[0];
const browser = await pw.chromium.launch({ executablePath: process.env.CHROME || undefined,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] });
const q = `seed=${opt('seed', 7)}&finish=${opt('finish', 'secret')}${flag('spine') ? '&spine=1' : ''}&renderer=${opt('renderer', 'webgpu')}`;

const loaded = new Set();
async function open(w, h, dpr, extra = '') {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  page.on('response', r => { const u = new URL(r.url()); if (u.pathname.includes('/viewer/pixi3d/dist/')) loaded.add(u.pathname.split('/').pop()); });
  page.on('pageerror', e => console.error('page:', e.message));
  await page.goto(`${BASE}/viewer/pixi3d/?${q}${extra}`);
  await page.waitForFunction(() => window.captureReady || window.__fps, null, { timeout: 60000 });
  return page;
}

if (mode === 'frames') {
  const out = args[1];
  mkdirSync(out, { recursive: true });
  const page = await open(700, 900, 1, '&capture=1&dpr=1');
  // summon out of the window → flap → roar → tail whip → called back in (click toggles)
  const plan = flag('legacy') ? [[.3, 'roar'], [3.4, 'poke'], [5.6, 'tail'], [6.9, 'flap']]
    : [[.4, 'poke'], [2.8, 'flap'], [4.6, 'roar'], [6.3, 'tail'], [7.6, 'poke']];
  await page.evaluate(() => { cap.auto(false); });
  for (let f = 0; f < 90; f++) {
    const t = f / 10;
    for (const [at, what] of plan) if (Math.abs(at - t) < .05)
      await page.evaluate(w => w === 'poke' ? cap.poke() : cap.trigger(w, 1), what);
    await page.evaluate(t => { cap.setRot(0, -20 * Math.cos(2 * Math.PI * t / 9)); cap.step(1 / 60, 6); }, t);
    await page.screenshot({ path: path.join(out, `f${String(f).padStart(3, '0')}.png`) });
  }
  console.log(await page.evaluate(() => JSON.stringify(cap.motion.log)), await page.evaluate(() => document.body.dataset.spine || ''));
} else if (mode === 'side') {
  const page = await open(700, 900, 1, '&capture=1&dpr=1');
  await page.evaluate(out => { cap.auto(false); cap.setRot(0, -45); if (out) cap.poke(); cap.step(1 / 60, out ? 170 : 60); }, flag('summon'));
  await page.screenshot({ path: args[1] });
} else if (mode === 'perf') {
  for (const [label, w, h, dpr, rate] of [['desktop 1280×900 @2x', 1280, 900, 2, 1], ['phone 390×844 @2x', 390, 844, 2, 1], ['phone 390×844 @2x, 4× CPU', 390, 844, 2, 4]]) {
    const page = await open(w, h, dpr);
    const cdp = await page.context().newCDPSession(page);
    if (rate > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    if (flag('summoned')) await page.mouse.click(w / 2, h / 2);   // measure with the dragon out of the card
    await page.waitForTimeout(2500);
    const r = await page.evaluate(() => new Promise(ok => {
      const ts = []; let last = performance.now();
      const tick = now => { ts.push(now - last); last = now; if (ts.length < 300) requestAnimationFrame(tick); else ok(ts); };
      requestAnimationFrame(tick);
    }));
    r.sort((a, b) => a - b);
    const mean = r.reduce((s, x) => s + x, 0) / r.length;
    const info = await page.evaluate(() => [document.body.dataset.renderer, window.__prof.ms.toFixed(2), window.__verts]);
    console.log(`${label}: ${(1000 / mean).toFixed(1)} fps, p95 ${r[Math.floor(r.length * .95)].toFixed(1)} ms, renderer ${info[0]}, rig+skin JS ${info[1]} ms/frame (${info[2]} verts)`);
    await page.close();
  }
  const { gzipSync } = await import('node:zlib');
  const { readFileSync } = await import('node:fs');
  const dist = new URL('../dist/', import.meta.url);
  let raw = 0, gz = 0;
  for (const f of loaded) { const b = readFileSync(new URL(f, dist)); raw += b.length; gz += gzipSync(b, { level: 9 }).length; }
  console.log(`JS loaded (${opt('renderer', 'webgpu')}): ${loaded.size} files, ${(raw / 1024).toFixed(0)} KB min, ${(gz / 1024).toFixed(0)} KB gzip`);
}
await browser.close();
