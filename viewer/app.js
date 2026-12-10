import { createHolo, FINISHES, TEXT_MODES } from './holo.js';

// Per-card presets (any card can switch finish / text effect in the panel).
const DEFAULT_FINISH = {
  'dark-magician': 'ultimate',
  'blue-eyes-white-dragon': 'quarter',
  'red-eyes-black-dragon': 'starlight',
  'dark-magician-girl': 'secret',
  'summoned-skull': 'ghost',
  'exodia-the-forbidden-one': 'gold',
};
// Background animation: [mode, centerX, centerY, radius] in art-window UV.
// mode 1 = magic circle spins inside its ring, 2 = nebula/smoke flow, 3 = energy pulse from the centre.
const BG_ANIM = {
  'dark-magician': [1, .5, .5, .47],
  'dark-magician-girl': [1, .5, .5, .47],
  'blue-eyes-white-dragon': [2, .5, .5, .5],
  'red-eyes-black-dragon': [3, .5, .45, .75],
  'summoned-skull': [2, .5, .5, .5],
  'exodia-the-forbidden-one': [3, .5, .5, .7],
};
const finishLabel = id => FINISHES.find(f => f.id === id)?.label ?? '普通';

const JOBS = '../cards/jobs/';
const BACK = '../cards/source-hd/Back-JP.png';
const MAX = 24;                       // max tilt in degrees
const SIN_MAX = Math.sin(MAX*Math.PI/180);
const $ = s => document.querySelector(s);
// Debug hooks for screenshots: ?pose=rotX,rotY,depth,flipped&finish=<id>&text=<id>&t=<sec>&intro=<sec>
const Q = new URLSearchParams(location.search);
const POSE = Q.get('pose');
const FIX_T = Q.has('t') ? +Q.get('t') : null;
const FIX_INTRO = Q.has('intro') ? +Q.get('intro') : null;

const gallery = $('#gallery'), detail = $('#detail'), stage = $('#stage'), card3d = $('#card3d');
const canvas = $('#canvas'), statusEl = $('#status');

// ---------- gallery ----------
const index = await fetch(JOBS + 'index.json').then(r => r.json());
for (const c of index) {
  const b = document.createElement('button');
  b.className = 'slot';
  b.innerHTML = `<div class="thumb"><img loading="lazy" alt=""><div class="shine"></div></div>
    <div class="meta"><span class="zh"></span><span class="r"></span></div>`;
  b.querySelector('img').src = `${JOBS}${c.slug}/thumb.jpg`;
  b.querySelector('img').alt = c.name_ja;
  b.querySelector('.zh').textContent = c.name_zh;
  b.querySelector('.r').textContent = finishLabel(DEFAULT_FINISH[c.slug]);
  const th = b.querySelector('.thumb');
  b.addEventListener('pointermove', e => {
    const r = th.getBoundingClientRect(), x = (e.clientX - r.left)/r.width, y = (e.clientY - r.top)/r.height;
    th.style.setProperty('--ry', `${(x - .5)*16}deg`); th.style.setProperty('--rx', `${(.5 - y)*16}deg`);
    th.style.setProperty('--mx', `${x*100}%`); th.style.setProperty('--my', `${y*100}%`);
  });
  b.addEventListener('pointerleave', () => { th.style.setProperty('--ry', '0deg'); th.style.setProperty('--rx', '0deg'); });
  b.addEventListener('click', () => { location.hash = c.slug; });
  gallery.append(b);
}

// ---------- detail state ----------
const S = {
  depth: 1.5, glow: .25, foil: .85, bgPar: 1, textFloat: .6, wobble: .6,
  inspect: false, sway: true, anim: true, finish: 0, textMode: 1,
};

function chips(box, items, onPick) {
  for (const it of items) {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.role = 'radio'; btn.dataset.id = it.id; btn.textContent = it.label; btn.title = it.en;
    btn.addEventListener('click', () => onPick(it.id));
    box.append(btn);
  }
}
const finishBox = $('#finishes'), textBox = $('#textModes');
function setFinish(id) {
  const i = Math.max(0, FINISHES.findIndex(f => f.id === id));
  S.finish = i;
  for (const btn of finishBox.children) btn.setAttribute('aria-checked', String(btn.dataset.id === FINISHES[i].id));
  $('#finishEn').textContent = FINISHES[i].en;
  $('#rarity').textContent = FINISHES[i].label;
}
function setTextMode(id, replay = true) {
  const i = Math.max(0, TEXT_MODES.findIndex(f => f.id === id));
  S.textMode = i;
  for (const btn of textBox.children) btn.setAttribute('aria-checked', String(btn.dataset.id === TEXT_MODES[i].id));
  $('#textEn').textContent = TEXT_MODES[i].en;
  if (replay) startIntro(0);
}
chips(finishBox, FINISHES, setFinish);
chips(textBox, TEXT_MODES, setTextMode);

const rot = { x: 0, y: 0 }, target = { x: 0, y: 0 };
let flip = 0, flipTarget = 0, holo = null, raf = 0, lastInput = 0, gyro = null, introStart = 0, lastT = 0;
let bgAnim = [0, .5, .5, .5];

// Damped springs give the monster and the floating text inertia: they lag, overshoot and settle.
const springs = { mon: { p: [0, 0], v: [0, 0] }, text: { p: [0, 0], v: [0, 0] } };
function stepSpring(s, goal, k, zeta, dt) {
  const c = 2*zeta*Math.sqrt(k);
  for (let i = 0; i < 2; i++) {
    const acc = k*(goal[i] - s.p[i]) - c*s.v[i];
    s.v[i] += acc*dt; s.p[i] += s.v[i]*dt;
  }
  return s.p;
}
function startIntro(delay) { introStart = performance.now() + delay; }

for (const id of ['depth', 'glow', 'foil', 'bgPar', 'textFloat', 'wobble']) {
  const el = $('#' + id), out = document.querySelector(`output[for="${id}"]`);
  const show = () => { S[id] = +el.value; out.value = (id === 'depth' && S[id] > 0 ? '+' : '') + S[id].toFixed(2); };
  el.addEventListener('input', show); show();
}
const toggle = (id, key) => $('#' + id).addEventListener('click', e => {
  S[key] = !S[key]; e.currentTarget.setAttribute('aria-pressed', String(S[key]));
});
toggle('sway', 'sway'); toggle('inspect', 'inspect'); toggle('anim', 'anim');
$('#replay').addEventListener('click', () => startIntro(0));
$('#recenter').addEventListener('click', () => { target.x = target.y = 0; if (gyro) gyro.base = null; lastInput = performance.now(); });
function doFlip() {
  flipTarget += 180;
  if (((flipTarget % 360) + 360) % 360 === 0) startIntro(380);   // text re-materialises when the front returns
}
$('#flip').addEventListener('click', doFlip);
$('#close').addEventListener('click', () => { location.hash = ''; });

// ---------- pointer: drag to tilt, tap to flip ----------
let drag = null;
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('.close')) return;
  stage.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, tx: target.x, ty: target.y, moved: false };
});
stage.addEventListener('pointermove', e => {
  lastInput = performance.now();
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 6) drag.moved = true;
  target.y = clamp(drag.ty + dx*.18, -MAX, MAX);
  target.x = clamp(drag.tx - dy*.18, -MAX, MAX);
});
stage.addEventListener('pointerup', () => {
  if (drag && !drag.moved) doFlip();
  drag = null; lastInput = performance.now();
});
stage.addEventListener('keydown', e => {
  const k = { ArrowLeft: [0, -3], ArrowRight: [0, 3], ArrowUp: [3, 0], ArrowDown: [-3, 0] }[e.key];
  if (k) { target.x = clamp(target.x + k[0], -MAX, MAX); target.y = clamp(target.y + k[1], -MAX, MAX); lastInput = performance.now(); e.preventDefault(); }
  if (e.key === 'Enter' || e.key === ' ') { doFlip(); e.preventDefault(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !detail.hidden) location.hash = ''; });

// ---------- gyroscope ----------
$('#motion').addEventListener('click', async e => {
  const btn = e.currentTarget;
  try {
    if (!window.isSecureContext) throw new Error('当前页面不是 HTTPS，浏览器禁止读取陀螺仪');
    if (typeof DeviceOrientationEvent === 'undefined') throw new Error('浏览器不支持方向传感器');
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      if (await DeviceOrientationEvent.requestPermission() !== 'granted') throw new Error('未授予"运动与方向"权限');
    }
    btn.textContent = '等待传感器…';
    const state = { base: null };
    const onOrient = ev => {
      if (ev.beta == null || ev.gamma == null) return;
      if (!gyro) { gyro = state; btn.textContent = '体感已开启'; btn.setAttribute('aria-pressed', 'true'); statusEl.textContent = ''; }
      if (!gyro.base) gyro.base = [ev.beta, ev.gamma];
      target.x = clamp(-(ev.beta - gyro.base[0])*.9, -MAX, MAX);
      target.y = clamp((ev.gamma - gyro.base[1])*.9, -MAX, MAX);
      lastInput = performance.now();
    };
    window.addEventListener('deviceorientation', onOrient);
    setTimeout(() => {
      if (gyro) return;
      window.removeEventListener('deviceorientation', onOrient);
      btn.textContent = '启用体感';
      statusEl.textContent = '体感不可用：没有收到方向数据（这台设备可能没有陀螺仪，请用手机打开）';
    }, 1500);
  } catch (err) { btn.textContent = '启用体感'; statusEl.textContent = '体感不可用：' + err.message; }
});

// ---------- render loop ----------
function frame(t) {
  raf = requestAnimationFrame(frame);
  const dt = Math.min(1/30, Math.max(0, (t - (lastT || t))/1000)); lastT = t;
  const idle = t - lastInput > 2500 && !drag;
  let tx = target.x, ty = target.y;
  if (S.sway && idle && !gyro) { tx = Math.sin(t/1400)*9; ty = Math.sin(t/1900)*16; }
  rot.x += (tx - rot.x)*.12; rot.y += (ty - rot.y)*.12; flip += (flipTarget - flip)*.14;
  card3d.style.transform = `rotateX(${rot.x}deg) rotateY(${rot.y + flip}deg)`;
  const rx = rot.x*Math.PI/180, ry = rot.y*Math.PI/180;
  const eye = [-Math.sin(ry)/SIN_MAX, Math.sin(rx)/SIN_MAX];
  const w = S.wobble;
  const monEye = FIX_T !== null ? eye : stepSpring(springs.mon, eye, 320 - 200*w, .95 - .45*w, dt);
  const textEye = FIX_T !== null ? eye : stepSpring(springs.text, eye, 260 - 220*w, .9 - .65*w, dt);
  const intro = FIX_INTRO ?? Math.max(-.01, (t - introStart)/1000);
  holo?.render({
    eye, monEye, textEye, depth: S.depth, bgPar: S.bgPar,
    time: FIX_T ?? t/1000, intro, anim: S.anim,
    finish: S.inspect ? 0 : S.finish, textMode: S.inspect ? 0 : S.textMode, textFloat: S.inspect ? 0 : S.textFloat,
    glow: S.inspect ? 0 : S.glow, foil: S.inspect ? 0 : S.foil,
    bgAnim, bgSpeed: 1,
  });
}

async function open(slug) {
  const entry = index.find(c => c.slug === slug);
  if (!entry) return close();
  const card = await fetch(`${JOBS}${slug}/card.json`).then(r => r.json());
  gallery.hidden = true; document.querySelector('.top').hidden = true; detail.hidden = false;
  $('#nameZh').textContent = card.name_zh; $('#nameJa').textContent = card.name_ja;
  setFinish(Q.get('finish') || DEFAULT_FINISH[slug] || 'common');
  setTextMode(Q.get('text') || 'grimoire', false);
  bgAnim = BG_ANIM[slug] ?? [0, .5, .5, .5];
  document.title = `${card.name_zh} · 決闘者の卡册`;
  $('#back').src = BACK;
  card3d.style.aspectRatio = `${card.width} / ${card.height}`;
  target.x = target.y = rot.x = rot.y = 0; flip = flipTarget = 0; lastInput = performance.now();
  springs.mon = { p: [0, 0], v: [0, 0] }; springs.text = { p: [0, 0], v: [0, 0] };
  if (POSE) {
    const [px, py, d, f] = POSE.split(',').map(Number);
    S.sway = false; target.x = rot.x = px; target.y = rot.y = py; lastInput = Infinity;
    if (!Number.isNaN(d)) { $('#depth').value = d; $('#depth').dispatchEvent(new Event('input')); }
    if (f) flip = flipTarget = 180;
  }
  statusEl.textContent = '加载图层…';
  holo = null;
  try {
    holo = await createHolo(canvas, `${JOBS}${slug}/`, card);
    statusEl.textContent = card.status === 'layered' ? '' : `图层状态：${card.status}`;
    $('#textGroup').hidden = !holo.hasText;
  } catch (err) { statusEl.textContent = '渲染失败：' + err.message; console.error(err); }
  startIntro(250);
  cancelAnimationFrame(raf); lastT = 0; raf = requestAnimationFrame(frame);
  stage.focus({ preventScroll: true });
}
function close() {
  cancelAnimationFrame(raf); holo = null;
  detail.hidden = true; gallery.hidden = false; document.querySelector('.top').hidden = false;
  document.title = '決闘者の卡册 · YGO 2.5D Holo';
}
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

const route = () => location.hash.length > 1 ? open(decodeURIComponent(location.hash.slice(1))) : close();
window.addEventListener('hashchange', route);
route();
