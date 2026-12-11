// Review renders for viewer/pixi3d (needs `playwright` or `playwright-core` and a Chromium; not used by the page).
//
// Any mode takes --card <slug> (default Blue-Eyes); close-up spots and sweep joints come from cards/pixi3d/<slug>.json.
//   node viewer/pixi3d/tools/capture.mjs frames <outdir> [--secs 16] [--fps 10] [--dpr 1] [--seed n] [--recall s] [--acts t:name,…] [--noauto]
//                                                       summon → random behaviours (or the scripted --acts) → recall; rotY −20° → +20° → −20°
//   node viewer/pixi3d/tools/capture.mjs closeups <outdir> [--times a,b,…]                       2× crops tracking neck, shoulder, hip, leg, wing tips
//   node viewer/pixi3d/tools/capture.mjs sweep <outdir> [--angles …]                             cutout joints held at fixed angles, 2× crops
//   node viewer/pixi3d/tools/capture.mjs side <out.png> [--summon]                             rotY −45°
//   node viewer/pixi3d/tools/capture.mjs perf [--spine] [--summoned] [--renderer webgl]                                        fps: 2× DPR, then 4× CPU throttle
//
// Env: BASE (default http://127.0.0.1:8796), CHROME (Chromium executable), PLAYWRIGHT (module path).
import { mkdirSync, readFileSync } from 'node:fs';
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
const CARD = opt('card', 'blue-eyes-white-dragon');
const CFG = JSON.parse(readFileSync(new URL(`../../../cards/pixi3d/${CARD}.json`, import.meta.url), 'utf8')).viewer;
const REVIEW = CFG.review || {};
const q = `seed=${opt('seed', 7)}&finish=${opt('finish', 'secret')}${flag('spine') ? '&spine=1' : ''}&renderer=${opt('renderer', 'webgpu')}${opt('card') ? '&card=' + CARD : ''}`;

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
  // summoned out of the window, then the random flight scheduler runs (seeded), called back in at the end.
  // --secs n (default 16)  --fps n (default 10)  --dpr n (default 1; 2 for close-up checks)
  const out = args[1], secs = Number(opt('secs', 16)), fps = Number(opt('fps', 10)), dpr = Number(opt('dpr', 1));
  mkdirSync(out, { recursive: true });
  const page = await open(700, 900, dpr, `&capture=1&dpr=${dpr}`);
  const n = Math.round(secs * fps), sub = Math.round(60 / fps);
  const back = Number(opt('recall', CFG.motion === 'giant' ? 3.2 : 2.2));
  const plan = flag('legacy') ? [[.3, 'roar'], [3.4, 'poke'], [5.6, 'tail'], [6.9, 'flap']] : [[.4, 'poke'], [secs - back, 'poke']];
  for (const tr of (opt('acts', '') || '').split(',').filter(Boolean)) { const [at, name] = tr.split(':'); plan.push([Number(at), name]); }
  await page.evaluate(on => { cap.auto(on); }, !flag('legacy') && !flag('noauto'));   // --noauto: only the --acts at:name list
  for (let f = 0; f < n; f++) {
    const t = f / fps;
    for (const [at, what] of plan) if (Math.abs(at - t) < .5 / fps)
      await page.evaluate(w => w === 'poke' ? cap.poke() : cap.trigger(w, 1), what);
    await page.evaluate(([t, secs, sub]) => { cap.setRot(0, -20 * Math.cos(2 * Math.PI * t / secs)); cap.step(1 / 60, sub); }, [t, secs, sub]);
    await page.screenshot({ path: path.join(out, `f${String(f).padStart(3, '0')}.png`) });
  }
  console.log(await page.evaluate(() => JSON.stringify(cap.motion.log)), await page.evaluate(() => document.body.dataset.spine || ''));
} else if (mode === 'closeups') {
  // same seeded run as `frames`, 2× DPR; at each sample time, crops follow joints and wing tips (one row per time)
  const out = args[1], secs = Number(opt('secs', 20));
  mkdirSync(out, { recursive: true });
  const page = await open(700, 900, 2, '&capture=1&dpr=2');
  const spots = flag('joints') ? REVIEW.joints : REVIEW.closeups;
  const times = (opt('times', '') || '0.6,0.75,0.9,1.2,2,3.5,5,6.5,8,9.5,11,12.5,14,15.5,17,18.6,19.4').split(',').map(Number);
  await page.evaluate(() => cap.auto(true));
  let t = 0, i = 0;
  const plan = [[.4, false], [secs - Number(opt('recall', CFG.motion === 'giant' ? 3.2 : 2.2)), false]];
  for (const T of times) {
    while (t < T - 1e-6) {
      for (const p of plan) if (!p[1] && t >= p[0]) { p[1] = true; await page.evaluate(() => cap.poke()); }
      await page.evaluate(([t, secs]) => { cap.setRot(0, -20 * Math.cos(2 * Math.PI * t / secs)); cap.step(1 / 60, 1); }, [t, secs]);
      t += 1 / 60;
    }
    for (const [name, bone, X, Y] of spots) {
      const [x, y] = await page.evaluate(([b, X, Y]) => cap.screen(b, X, Y), [bone, X, Y]);
      const R = 70, cx = Math.max(R, Math.min(700 - R, x)), cy = Math.max(R, Math.min(900 - R, y));
      await page.screenshot({ path: path.join(out, `${String(i).padStart(2, '0')}_${T.toFixed(2)}_${name}.png`), clip: { x: cx - R, y: cy - R, width: 2 * R, height: 2 * R } });
    }
    i++;
  }
} else if (mode === 'sweep') {
  // each cutout joint held at −30…+30° (in the card, head-on, 2× DPR); crops around the joint, one row per joint
  const out = args[1];
  mkdirSync(out, { recursive: true });
  const page = await open(700, 900, 2, '&capture=1&dpr=2');
  const joints = REVIEW.sweep;
  const angles = (opt('angles', '-30,-15,-8,0,8,15,30')).split(',').map(Number);
  // --summoned: joints checked with the monster out of the card (parts outside the art window are visible)
  await page.evaluate(out => { cap.auto(false); cap.setRot(0, 0); if (out) cap.poke(); cap.step(1 / 60, out ? 540 : 30); }, flag('summoned'));
  const R = Number(opt('r', 60));
  for (const [bone, X, Y] of joints) for (const a of angles) {
    await page.evaluate(([bone, a]) => { cap.pose({ [bone]: a * Math.PI / 180 }); cap.step(1 / 60, 2); }, [bone, a]);
    const [x, y] = await page.evaluate(([b, X, Y]) => cap.screen(b.split('.')[0], X, Y), [bone, X, Y]);   // 'bone.rx': out-of-plane
    await page.screenshot({ path: path.join(out, `${bone}_${a}.png`), clip: { x: Math.max(0, x - R), y: Math.max(0, y - R), width: 2 * R, height: 2 * R } });
  }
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
