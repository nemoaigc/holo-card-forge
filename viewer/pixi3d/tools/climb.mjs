// Review renders for the skeletal climb (?mode=climb). Needs playwright(-core) and a Chromium; not used by the page.
//   node viewer/pixi3d/tools/climb.mjs frames <outdir> [--secs 12] [--fps 30] [--dpr 1] [--yaw 0|sweep] [--card slug]
//        frame f<NNN>.png per step; the climb starts at 0.5 s, idle behaviours follow. --yaw sweep turns the card
//        −25° → +25° → −25° over the run. Writes log.json (IK reach error per chain, root, ring / fade state).
//   node viewer/pixi3d/tools/climb.mjs ring <outdir> [--fps 30] [--secs 10]
//        head-on, 2× DPR, the same instant three times: f<NNN>.png as seen, f<NNN>_bg.png with the monster hidden
//        (background only), f<NNN>_in.png with only what is behind the card plane (the part still inside the window).
//        tools/climb_ring_check.py reads them.
//   node viewer/pixi3d/tools/climb.mjs joints <outdir> [--times …]   2× crops of shoulders, elbows, hips, knees (joints.json)
//   node viewer/pixi3d/tools/climb.mjs perf [--renderer webgl]          fps at 2× DPR, then 4× CPU throttle, during the climb
// Env: BASE (default http://127.0.0.1:8802), PLAYWRIGHT (module path).
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT || 'playwright-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8802';
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i < 0 ? d : args[i + 1]; };
const mode = args[0];
const CARD = opt('card', 'obelisk-the-tormentor');
const browser = await pw.chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] });

async function open(w, h, dpr, extra = '') {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  page.on('pageerror', e => console.error('page:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await page.goto(`${BASE}/viewer/pixi3d/?mode=climb&seed=${opt('seed', 7)}&renderer=${opt('renderer', 'webgpu')}&card=${CARD}${extra}`);
  await page.waitForFunction(() => window.captureReady || window.__fps || window.captureError, null, { timeout: 60000 });
  return page;
}

if (mode === 'frames' || mode === 'ring') {
  const out = args[1], secs = Number(opt('secs', mode === 'ring' ? 10 : 12)), fps = Number(opt('fps', 30));
  const dpr = Number(opt('dpr', mode === 'ring' ? 2 : 1)), yaw = opt('yaw', '0'), start = Number(opt('start', .5));
  const W = Number(opt('w', 700)), H = Number(opt('h', 900));
  mkdirSync(out, { recursive: true });
  const page = await open(W, H, dpr, `&capture=1&dpr=${dpr}`);
  const n = Math.round(secs * fps), sub = Math.max(1, Math.round(60 / fps)), log = [];
  await page.evaluate(() => cap.auto(true));
  let started = false;
  for (let f = 0; f < n; f++) {
    const t = f / fps;
    if (!started && t >= start) { started = true; await page.evaluate(() => cap.poke()); }
    const ry = yaw === 'sweep' ? -25 * Math.cos(2 * Math.PI * t / secs) : Number(yaw);
    const info = await page.evaluate(([ry, sub, fps]) => {
      cap.setRot(0, ry); cap.step(1 / (fps * sub), sub);
      const m = cap.motion;
      return { ...m.debug, win: cap.windowScreen(), ring: +(m.ringK ?? 0).toFixed(3), fade: +(m.fadeK ?? 0).toFixed(3), P: m.P.map(v => +v.toFixed(3)), mode: m.mode };
    }, [ry, sub, fps]);
    log.push({ f, t: +t.toFixed(3), ...info });
    const name = `f${String(f).padStart(3, '0')}`;
    await page.screenshot({ path: path.join(out, `${name}.png`) });
    if (mode === 'ring') {
      await page.evaluate(() => { cap.monster(false); cap.step(0, 1); });
      await page.screenshot({ path: path.join(out, `${name}_bg.png`) });
      await page.evaluate(() => { cap.monster(true); cap.behind(true); cap.step(0, 1); });
      await page.screenshot({ path: path.join(out, `${name}_in.png`) });
      await page.evaluate(() => { cap.behind(false); });
    }
  }
  const geo = await page.evaluate(() => cap.windowScreen());
  writeFileSync(path.join(out, 'log.json'), JSON.stringify({ fps, dpr, start, window: geo, frames: log }));
  console.log(JSON.stringify(await page.evaluate(() => cap.motion.log)));
} else if (mode === 'joints') {
  // 2× DPR crops that follow the shoulders, elbows, hips and knees through the climb (one row per time)
  const out = args[1], R = Number(opt('r', 80));
  const times = (opt('times', '1.6,2.6,3.4,4.2,4.6,5.2,5.6,6.2,6.8,7.6,8.4')).split(',').map(Number);
  const spots = [['shoulder_l', 'l_arm', 130, 330], ['elbow_l', 'l_fore', 150, 575], ['shoulder_r', 'r_arm', 880, 330], ['elbow_r', 'r_fore', 900, 570],
    ['hip_l', 'l_thigh', 400, 1040], ['knee_l', 'l_shin', 330, 1300], ['hip_r', 'r_thigh', 590, 1040], ['knee_r', 'r_shin', 600, 1300]];
  mkdirSync(out, { recursive: true });
  const page = await open(700, 900, 2, '&capture=1&dpr=2');
  await page.evaluate(() => { cap.auto(false); cap.setRot(0, 0); cap.poke(); });
  let t = 0;
  const rows = [];
  for (const T of times) {
    const n = Math.round((T - t) * 60);
    await page.evaluate(n => cap.step(1 / 60, n), n);
    t += n / 60;
    const row = [];
    for (const [name, bone, X, Y] of spots) {
      const [x, y] = await page.evaluate(([b, X, Y]) => cap.screen(b, X, Y), [bone, X, Y]);
      const cx = Math.max(R, Math.min(700 - R, x)), cy = Math.max(R, Math.min(900 - R, y));
      const f = `${T.toFixed(1)}_${name}.png`;
      await page.screenshot({ path: path.join(out, f), clip: { x: cx - R, y: cy - R, width: 2 * R, height: 2 * R } });
      row.push(f);
    }
    rows.push([T, row]);
  }
  writeFileSync(path.join(out, 'joints.json'), JSON.stringify({ spots: spots.map(s => s[0]), rows }));
} else if (mode === 'perf') {
  for (const [label, w, h, dpr, rate] of [['desktop 1280×900 @2x', 1280, 900, 2, 1], ['phone 390×844 @2x', 390, 844, 2, 1], ['phone 390×844 @2x, 4× CPU', 390, 844, 2, 4]]) {
    const page = await open(w, h, dpr);
    const cdp = await page.context().newCDPSession(page);
    if (rate > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    await page.mouse.click(w / 2, h / 2);                  // start the climb
    await page.waitForTimeout(300);
    const r = await page.evaluate(() => new Promise(ok => {
      const ts = []; let last = performance.now();
      const tick = now => { ts.push(now - last); last = now; if (ts.length < 480) requestAnimationFrame(tick); else ok(ts); };
      requestAnimationFrame(tick);
    }));
    r.sort((a, b) => a - b);
    const mean = r.reduce((s, x) => s + x, 0) / r.length;
    const info = await page.evaluate(() => [document.body.dataset.renderer, window.__prof.ms.toFixed(2), window.__verts]);
    console.log(`${label}: ${(1000 / mean).toFixed(1)} fps, p95 ${r[Math.floor(r.length * .95)].toFixed(1)} ms, renderer ${info[0]}, rig+IK+skin JS ${info[1]} ms/frame (${info[2]} verts)`);
    await page.close();
  }
}
await browser.close();
