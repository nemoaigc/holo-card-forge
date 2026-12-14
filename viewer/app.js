// Viewer v3 UI: wallpaper temple + theme skins (docs/design.md). Rendering lives in holo.js and friends;
// this file only wires data, skins, panel controls, input and the render loop.
import { createHolo, FINISHES, TEXT_MODES } from './holo.js';
import { windowed } from './window2d.js';
import { clearOverlay } from './popout.js';
import { BG_ANIM } from './bganim.js';
import { SKIN_IDS, loadSkin, applySkin, icons, levelGlyph } from './skin.js';
import { svg } from './icons.js';
import { createSummon3d } from './summon3d.js';

const $ = id => document.getElementById(id);
const Q = new URLSearchParams(location.search);
// 3D summon (cards with a PixiJS rig) opens over the wall; the card loop sleeps while it is up
const summon3d = createSummon3d({ button: $('sum3d'), overlay: $('s3d'), back: $('s3dBack'), replay: $('s3dReplay'), wait: $('s3dWait'), onChange: () => kick() });
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Debug hooks for screenshots: ?pose=rotX,rotY,depth,flipped&finish=<id>&text=<id>&t=<sec>&intro=<sec>#slug
const POSE = Q.get('pose');
const FIX_T = Q.has('t') ? +Q.get('t') : null;
const FIX_INTRO = Q.has('intro') ? +Q.get('intro') : (REDUCED ? 10 : null);
const MAX = 24, SIN_MAX = Math.sin(MAX*Math.PI/180);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------- data: themes = card sets, each with a default skin ----------
// Duel Monsters exists only where the local pipeline output (cards/jobs) exists; originals are public.
const SOURCES = [
  { manifest: '../cards/originals/manifest.json', base: '../cards/originals/' },
  { manifest: '../cards/manifest.json', base: '../cards/jobs/', index: '../cards/jobs/index.json' },
];
const getJSON = url => fetch(url).then(r => { if (!r.ok) throw new Error(`${url}: ${r.status}`); return r.json(); });

async function loadTheme(src) {
  const m = await getJSON(src.manifest);
  let cards = m.cards;
  if (src.index) {
    const index = await getJSON(src.index);
    const ok = new Set(index.filter(c => c.status === 'layered').map(c => c.slug));
    cards = cards.filter(c => ok.has(c.slug));
  } else {
    const has = await Promise.all(cards.map(c => c.static
      ? fetch(src.base + c.static.card, { method: 'HEAD' }).then(r => r.ok, () => false) : false));
    cards = cards.filter((c, i) => has[i]);
  }
  if (!cards.length) return null;
  const theme = { id: m.id, title: m.title ?? m.id, skin: m.skin ?? 'neutral', base: src.base,
    back: m.back ? `../cards/source-hd/${m.back}` : null, cards: [] };
  theme.cards = cards.map(c => ({ ...c, theme,
    thumb: c.static ? src.base + c.static.thumb : `${src.base}${c.slug}/thumb.jpg` }));
  return theme;
}

const themes = (await Promise.all(SOURCES.map(s => loadTheme(s).catch(() => null)))).filter(Boolean);
const allCards = themes.flatMap(t => t.cards);

// ---------- state ----------
const num = (k, d) => Q.has(k) && Number.isFinite(+Q.get(k)) ? +Q.get(k) : d;
const S = {
  depth: num('depth', 1.5), foil: num('foil', .85), glow: num('glow', .25), bgPar: num('bg', 1), dim: Q.has('dim') ? num('dim', null) : null,
  textFloat: num('tf', .6), wobble: num('wob', .6),
  inspect: false, sway: !REDUCED, anim: !REDUCED, finish: 0, textMode: 1,
};
let skinOverride = SKIN_IDS.includes(Q.get('skin')) ? Q.get('skin') : null;
const rot = { x: 0, y: 0 }, target = { x: 0, y: 0 };
let flip = 0, flipTarget = 0, raf = 0, lastInput = 0, gyro = null, introStart = 0, lastT = 0, bgAnim = [0, .5, .5, .5];
let skin = null, current = null, holo = null, staticCard = false, firstOpen = true, openToken = 0;

const PARAMS = [
  { k: 'depth', label: '深度', min: -3, max: 3, step: .05, def: 1.5, fmt: v => (v > 0 ? '+' : '') + v.toFixed(2) },
  { k: 'foil', label: '镭射', min: 0, max: 1, step: .01, def: .85, fmt: v => v.toFixed(2) },
  { k: 'glow', label: '轮廓光', min: 0, max: 1, step: .01, def: .25, fmt: v => v.toFixed(2) },
  { k: 'bgPar', label: '背景视差', min: 0, max: 1, step: .01, def: 1, fmt: v => v.toFixed(2) },
  { k: 'dim', label: '壁纸压暗', min: 0, max: 1, step: .01, def: null, fmt: v => `${Math.round(v*100)}%` },
];
const paramValue = p => p.k === 'dim' ? (S.dim ?? skin?.wallpaper.darken ?? .5) : S[p.k];

// ---------- skins ----------
async function setSkin(id) {
  const s = await loadSkin(id);
  if (skin && s.id === skin.id) return;
  skin = s;
  applySkin(s);
  document.documentElement.classList.add('skinned');
  try { localStorage.setItem('hcf-skin', s.id); } catch {}
  applyDim();
  if (current) { renderStars(current); renderThumbs(); }
  renderSkinChips();
  syncRows();
}
const wantedSkin = card => skinOverride ?? card?.theme.skin ?? 'neutral';

// ---------- wallpaper: two layers, cross-fade ----------
const walls = [...$('wall').children];
let wallOn = 0, wallSrc = '';
function setWall(src) {
  if (src === wallSrc) return;
  wallSrc = src;
  const next = walls[1 - wallOn], img = new Image();
  img.onload = () => {
    if (wallSrc !== src) return;
    next.style.backgroundImage = `url("${src}")`;
    next.classList.add('on'); walls[wallOn].classList.remove('on'); wallOn = 1 - wallOn;
  };
  img.src = src;
  document.documentElement.style.setProperty('--wall-img', `url("${src}")`);
}
function applyDim() {
  const v = S.dim ?? skin?.wallpaper.darken;
  if (v == null) document.documentElement.style.removeProperty('--wall-darken');
  else document.documentElement.style.setProperty('--wall-darken', String(v));
}

// ---------- binder ----------
const thumbsBox = $('thumbs');
function renderThumbs() {
  const cards = current ? current.theme.cards : allCards;
  const slots = cards.map(c => `<button role="radio" aria-checked="false" data-slug="${c.slug}" aria-label="${esc(c.name_ja || c.name_en)}"><img src="${c.thumb}" alt="" decoding="async"></button>`);
  const empty = cards.length < 4 ? 1 : (cards.length % 4 ? 4 - cards.length % 4 : 1);
  for (let i = 0; i < empty; i++) slots.push(`<button class="add" data-add aria-label="新卡">${svg(icons(skin).add)}</button>`);
  thumbsBox.innerHTML = slots.join('');
  markThumb();
}
function markThumb() {
  for (const b of thumbsBox.children) {
    const on = b.dataset.slug === current?.slug;
    b.classList.toggle('on', on);
    if (b.dataset.slug) b.setAttribute('aria-checked', String(on));
  }
}
thumbsBox.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.add !== undefined) return void $('forge').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
  location.hash = b.dataset.slug;
});

function renderThemes() {
  $('themes').innerHTML = themes.map(t => `<button role="radio" aria-checked="false" data-theme="${t.id}" style="--img:url('${t.cards[0].thumb}')">
    <b>${esc(t.title)}</b><small>${String(t.cards.length).padStart(2, '0')}</small></button>`).join('');
  markTheme();
}
function markTheme() {
  for (const b of $('themes').children) {
    const on = b.dataset.theme === current?.theme.id;
    b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on));
  }
}
$('themes').addEventListener('click', e => {
  const b = e.target.closest('button[data-theme]');
  const t = b && themes.find(x => x.id === b.dataset.theme);
  if (t && t !== current?.theme) location.hash = t.cards[0].slug;
});

async function renderSkinChips() {
  const all = await Promise.all(SKIN_IDS.map(loadSkin));
  const items = [['', '自动'], ...all.map(s => [s.id, s.label])];
  $('skins').innerHTML = items.map(([id, l]) => `<button role="radio" data-skin="${id}" aria-checked="${String((skinOverride ?? '') === id)}" class="${(skinOverride ?? '') === id ? 'on' : ''}">${esc(l)}</button>`).join('');
}
$('skins').addEventListener('click', e => {
  const b = e.target.closest('button[data-skin]');
  if (!b) return;
  skinOverride = b.dataset.skin || null;
  const u = new URL(location.href);
  if (skinOverride) u.searchParams.set('skin', skinOverride); else u.searchParams.delete('skin');
  history.replaceState(null, '', u);
  setSkin(wantedSkin(current)).then(renderSkinChips);
});

// ---------- tabs, rail, drawer ----------
function showTab(name) {
  const binder = name === 'binder';
  $('tabBinder').classList.toggle('on', binder); $('tabBinder').setAttribute('aria-selected', String(binder));
  $('tabTheme').classList.toggle('on', !binder); $('tabTheme').setAttribute('aria-selected', String(!binder));
  $('vBinder').hidden = !binder; $('vTheme').hidden = binder;
}
$('tabBinder').addEventListener('click', () => showTab('binder'));
$('tabTheme').addEventListener('click', () => showTab('theme'));
$('tabBinder').parentElement.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { const t = $('tabBinder').classList.contains('on') ? 'theme' : 'binder'; showTab(t); $(t === 'binder' ? 'tabBinder' : 'tabTheme').focus(); }
});
function setDrawer(open) {
  $('panel').classList.toggle('open', open);
  $('menu').setAttribute('aria-expanded', String(open)); $('sheetH').setAttribute('aria-expanded', String(open));
  if (!open) $('scroll').scrollTop = 0;
}
$('menu').addEventListener('click', () => setDrawer(!$('panel').classList.contains('open')));
$('sheetH').addEventListener('click', () => setDrawer(!$('panel').classList.contains('open')));

document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const go = a.dataset.go, smooth = REDUCED ? 'auto' : 'smooth';
  if (go === 'top') return void window.scrollTo({ top: 0, behavior: smooth });
  if (go === 'forge') return void $('forge').scrollIntoView({ behavior: smooth });
  document.querySelectorAll('.rail [data-go]').forEach(x => x.classList.toggle('on', x === a));
  window.scrollTo({ top: 0, behavior: smooth });
  showTab('binder');
  const el = { binder: null, finish: $('hFin'), params: $('hPar') }[go];
  const sc = $('scroll');
  sc.scrollTo({ top: el ? el.offsetTop - 12 : 0, behavior: smooth });
}));

// ---------- finishes, text effects, toggles ----------
// Static (not yet layered) cards preview a finish as a tint over the flat face.
const FX = ['none', 'linear-gradient(135deg,#f6dd8a55,#fff0,#e9c35a66)', 'repeating-linear-gradient(45deg,#fff3 0 2px,#0000 2px 5px)',
  'linear-gradient(#fff1,#0001)', 'linear-gradient(135deg,#d9b15a99,#f5e3a099)', 'radial-gradient(circle at 30% 30%,#fff9 0 1px,#0000 2px) 0 0/9px 9px',
  'linear-gradient(#cfe8ff66,#cfe8ff66)', 'linear-gradient(120deg,#ff9ad566,#9be7ff66,#fff59a66)'];
// on the card face itself, pattern previews (stripes, dot grid) become soft gradients
const FACE_FX = FX.map((f, i) => ({ 2: 'linear-gradient(135deg,#ff9ad533,#9be7ff44 50%,#fff59a33)',
  5: 'linear-gradient(160deg,#fff0 20%,#dff3ff77 50%,#fff0 80%)' })[i] ?? f);
const shortLabel = l => l.replace(/碎钻$/, '');
$('fin').innerHTML = FINISHES.map((f, i) => `<button role="radio" aria-checked="false" data-idx="${i}" title="${f.en}"><span class="sw" style="--fx:none"></span><span class="lb">${shortLabel(f.label)}</span></button>`).join('');
$('chips').innerHTML = TEXT_MODES.map((m, i) => `<button role="radio" aria-checked="false" data-idx="${i}" title="${m.en}">${m.label}</button>`).join('');

function setFinish(i) {
  S.finish = clamp(i | 0, 0, FINISHES.length - 1);
  [...$('fin').children].forEach((b, j) => { b.classList.toggle('on', j === S.finish); b.setAttribute('aria-checked', String(j === S.finish)); });
  $('finV').textContent = FINISHES[S.finish].label;
  $('tag').textContent = FINISHES[S.finish].label;
  $('fx').style.setProperty('--fx', FACE_FX[S.finish]);
}
function setTextMode(i, replay = true) {
  S.textMode = clamp(i | 0, 0, TEXT_MODES.length - 1);
  [...$('chips').children].forEach((b, j) => { b.classList.toggle('on', j === S.textMode); b.setAttribute('aria-checked', String(j === S.textMode)); });
  if (replay) startIntro(0);
}
$('fin').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setFinish(+b.dataset.idx); });
$('chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTextMode(+b.dataset.idx); });
for (const box of ['fin', 'chips', 'thumbs']) radioKeys($(box));

const TOGGLES = [
  { id: 'sway', label: '摆动', on: () => S.sway, act: () => { S.sway = !S.sway; } },
  { id: 'anim', label: '动态', on: () => S.anim, act: () => { S.anim = !S.anim; } },
  { id: 'inspect', label: '检查', on: () => S.inspect, act: () => { S.inspect = !S.inspect; } },
  { id: 'flip', label: '翻面', act: () => doFlip() },
  { id: 'replay', label: '重播', act: () => startIntro(0) },
];
const canGyro = typeof DeviceOrientationEvent !== 'undefined' && matchMedia('(pointer: coarse)').matches;
if (canGyro) TOGGLES.push({ id: 'gyro', label: '体感', on: () => Boolean(gyro), act: enableGyro });
function renderToggles() {
  $('toggles').innerHTML = TOGGLES.map(t => `<button data-t="${t.id}"${t.on ? ` aria-pressed="${t.on()}"` : ''}>${t.label}</button>`).join('');
}
$('toggles').addEventListener('click', async e => {
  const b = e.target.closest('button'); const t = b && TOGGLES.find(x => x.id === b.dataset.t);
  if (!t) return;
  await t.act(); renderToggles();
  $('toggles').querySelector(`[data-t="${t.id}"]`)?.focus();
});
renderToggles();

// ---------- sliders: the whole row is the slider ----------
const rowsBox = $('rows');
rowsBox.innerHTML = PARAMS.map(p => `<div class="row" role="slider" tabindex="0" data-k="${p.k}" aria-label="${p.label}" aria-valuemin="${p.min}" aria-valuemax="${p.max}"><span>${p.label}</span><span class="mono"></span></div>`).join('');
function syncRows() {
  for (const row of rowsBox.children) {
    const p = PARAMS.find(x => x.k === row.dataset.k), v = paramValue(p);
    row.style.setProperty('--p', `${((v - p.min)/(p.max - p.min))*100}%`);
    row.setAttribute('aria-valuenow', String(+v.toFixed(3)));
    row.setAttribute('aria-valuetext', p.fmt(v));
    row.lastElementChild.textContent = p.fmt(v);
  }
}
function setParam(p, v) {
  v = clamp(Math.round(v/p.step)*p.step, p.min, p.max);
  if (p.k === 'dim') { S.dim = v; applyDim(); } else S[p.k] = v;
  syncRows();
}
rowsBox.addEventListener('pointerdown', e => {
  const row = e.target.closest('.row'); if (!row) return;
  const p = PARAMS.find(x => x.k === row.dataset.k);
  const at = ev => { const r = row.getBoundingClientRect(); setParam(p, p.min + clamp((ev.clientX - r.left)/r.width, 0, 1)*(p.max - p.min)); };
  const start = { x: e.clientX, y: e.clientY }; let live = e.pointerType === 'mouse';
  if (live) { at(e); row.classList.add('drag'); }
  row.setPointerCapture(e.pointerId);
  const move = ev => {
    if (!live && Math.abs(ev.clientX - start.x) > 6 && Math.abs(ev.clientX - start.x) > Math.abs(ev.clientY - start.y)) { live = true; row.classList.add('drag'); }
    if (live) at(ev);
  };
  const up = ev => {
    if (!live && ev.type === 'pointerup' && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) at(ev);
    row.classList.remove('drag');
    row.removeEventListener('pointermove', move); row.removeEventListener('pointerup', up); row.removeEventListener('pointercancel', up);
  };
  row.addEventListener('pointermove', move); row.addEventListener('pointerup', up); row.addEventListener('pointercancel', up);
});
rowsBox.addEventListener('keydown', e => {
  const row = e.target.closest('.row'); if (!row) return;
  const p = PARAMS.find(x => x.k === row.dataset.k), v = paramValue(p), big = (p.max - p.min)/10;
  const nv = { ArrowRight: v + p.step, ArrowUp: v + p.step, ArrowLeft: v - p.step, ArrowDown: v - p.step,
    PageUp: v + big, PageDown: v - big, Home: p.min, End: p.max }[e.key];
  if (nv === undefined) return;
  e.preventDefault(); setParam(p, e.shiftKey && e.key.startsWith('Arrow') ? v + (nv - v)*10 : nv);
});
rowsBox.addEventListener('dblclick', e => {
  const row = e.target.closest('.row'); if (!row) return;
  const p = PARAMS.find(x => x.k === row.dataset.k);
  if (p.k === 'dim') { S.dim = null; applyDim(); syncRows(); } else setParam(p, p.def);
});

// ---------- copy link, recenter ----------
$('copy').addEventListener('click', async () => {
  const u = new URL(location.pathname, location.origin);
  if (skinOverride) u.searchParams.set('skin', skinOverride);
  u.searchParams.set('finish', FINISHES[S.finish].id);
  if (holo?.hasText) u.searchParams.set('text', TEXT_MODES[S.textMode].id);
  for (const [k, q] of [['depth', 'depth'], ['foil', 'foil'], ['glow', 'glow'], ['bgPar', 'bg']]) u.searchParams.set(q, String(+S[k].toFixed(2)));
  if (S.dim != null) u.searchParams.set('dim', String(+S.dim.toFixed(2)));
  u.hash = current?.slug ?? '';
  let ok = false;
  try { await navigator.clipboard.writeText(u.href); ok = true; } catch {
    const ta = document.createElement('textarea'); ta.value = u.href; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta); ta.select(); try { ok = document.execCommand('copy'); } catch {} ta.remove();
  }
  const L = $('copyL'), icon = $('copy').firstElementChild;
  L.textContent = ok ? '已复制' : u.href.replace(location.origin, '');
  icon.innerHTML = svg(icons(skin)[ok ? 'check' : 'link']);
  clearTimeout(L._t); L._t = setTimeout(() => { L.textContent = '复制参数链接'; icon.innerHTML = svg(icons(skin).link); }, 1600);
});
$('recenter').addEventListener('click', () => { target.x = target.y = 0; flipTarget = Math.round(flipTarget/360)*360; if (gyro) gyro.base = null; lastInput = performance.now(); });

// ---------- card: tilt, flip, gyro ----------
const stage = $('stage'), card3d = $('card3d'), canvas = $('canvas'), flat = $('flat'), statusEl = $('status');
const springs = { mon: { p: [0, 0], v: [0, 0] }, text: { p: [0, 0], v: [0, 0] } };
function stepSpring(s, goal, k, zeta, dt) {
  const c = 2*zeta*Math.sqrt(k);
  for (let i = 0; i < 2; i++) { const acc = k*(goal[i] - s.p[i]) - c*s.v[i]; s.v[i] += acc*dt; s.p[i] += s.v[i]*dt; }
  return s.p;
}
function startIntro(delay) { introStart = performance.now() + delay; }
function doFlip() {
  flipTarget += 180;
  if (((flipTarget % 360) + 360) % 360 === 0) startIntro(380);
}

let drag = null;
stage.addEventListener('pointerdown', e => {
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
const onCard = e => { const r = card3d.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
// a card that can summon: a single tap still flips (after a short wait), a double tap summons
let tapWait = 0;
const tapCard = () => {
  if (!summon3d.available()) return doFlip();
  if (tapWait) { clearTimeout(tapWait); tapWait = 0; summon3d.open(); return; }
  tapWait = setTimeout(() => { tapWait = 0; doFlip(); }, 280);
};
const endDrag = e => {
  if (drag && !drag.moved && e.type === 'pointerup' && onCard(e)) tapCard();
  drag = null; lastInput = performance.now();
};
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);
stage.addEventListener('keydown', e => {
  const k = { ArrowLeft: [0, -3], ArrowRight: [0, 3], ArrowUp: [3, 0], ArrowDown: [-3, 0] }[e.key];
  if (k) { target.x = clamp(target.x + k[0], -MAX, MAX); target.y = clamp(target.y + k[1], -MAX, MAX); lastInput = performance.now(); e.preventDefault(); }
  if (e.key === 'Enter' || e.key === ' ') { doFlip(); e.preventDefault(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('panel').classList.contains('open')) setDrawer(false); });

async function enableGyro() {
  if (gyro) { gyro = null; return; }
  try {
    if (!window.isSecureContext) throw new Error('需要 HTTPS');
    if (typeof DeviceOrientationEvent.requestPermission === 'function'
      && await DeviceOrientationEvent.requestPermission() !== 'granted') throw new Error('未授权');
    const state = { base: null };
    await new Promise((resolve, reject) => {
      const onOrient = ev => {
        if (ev.beta == null || ev.gamma == null) return;
        if (!gyro && state.base === null) { gyro = state; resolve(); }
        if (gyro !== state) return void window.removeEventListener('deviceorientation', onOrient);
        if (!state.base) state.base = [ev.beta, ev.gamma];
        target.x = clamp(-(ev.beta - state.base[0])*.9, -MAX, MAX);
        target.y = clamp((ev.gamma - state.base[1])*.9, -MAX, MAX);
        lastInput = performance.now();
      };
      window.addEventListener('deviceorientation', onOrient);
      setTimeout(() => { if (!gyro) { window.removeEventListener('deviceorientation', onOrient); reject(new Error('没有方向数据')); } }, 1500);
    });
    statusEl.textContent = '';
  } catch (err) { statusEl.textContent = `体感不可用：${err.message}`; }
}

// ---------- render loop (paused when the viewer is off screen or the tab is hidden) ----------
let visible = true;
new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); }, { threshold: 0.05 }).observe($('viewer'));
document.addEventListener('visibilitychange', kick);
function kick() {
  cancelAnimationFrame(raf);
  if (visible && !document.hidden && !summon3d.isOpen()) { lastT = 0; raf = requestAnimationFrame(frame); }
}
function frame(t) {
  raf = requestAnimationFrame(frame);
  const dt = Math.min(1/30, Math.max(0, (t - (lastT || t))/1000)); lastT = t;
  const idle = t - lastInput > 2500 && !drag;
  let tx = target.x, ty = target.y;
  if (S.sway && idle && !gyro) { tx = Math.sin(t/1400)*9; ty = Math.sin(t/1900)*16; }
  rot.x += (tx - rot.x)*.12; rot.y += (ty - rot.y)*.12; flip += (flipTarget - flip)*.14;
  card3d.style.transform = `rotateX(${rot.x}deg) rotateY(${rot.y + flip}deg)`;
  if (staticCard) { $('sheen').style.setProperty('--sx', `${50 - rot.y*2.2 + rot.x}%`); return; }
  const rx = rot.x*Math.PI/180, ry = rot.y*Math.PI/180;
  const eye = [-Math.sin(ry)/SIN_MAX, Math.sin(rx)/SIN_MAX];
  const w = S.wobble;
  const monEye = FIX_T !== null ? eye : stepSpring(springs.mon, eye, 320 - 200*w, .95 - .45*w, dt);
  const textEye = FIX_T !== null ? eye : stepSpring(springs.text, eye, 260 - 220*w, .9 - .65*w, dt);
  const intro = FIX_INTRO ?? Math.max(-.01, (t - introStart)/1000);
  holo?.render(renderState(eye, monEye, textEye, FIX_T ?? t/1000, intro, S.finish));
}
function renderState(eye, monEye, textEye, time, intro, finish, r = [rot.x, rot.y + flip]) {
  return {
    eye, monEye, textEye, depth: S.depth, bgPar: S.bgPar, time, intro, anim: S.anim, rot: r,
    finish: S.inspect ? 0 : finish, textMode: S.inspect ? 0 : S.textMode, textFloat: S.inspect ? 0 : S.textFloat,
    glow: S.inspect ? 0 : S.glow, foil: S.inspect ? 0 : S.foil, bgAnim, bgSpeed: 1,
  };
}

// Finish swatches from the real renderer: draw each finish once (card facing the viewer, light from the side)
// and crop the art window; pop-out monsters live on their own overlay canvas and are composited on top.
function finishSwatches(card) {
  const sw = [...$('fin').querySelectorAll('.sw')];
  if (!holo || !canvas.width) return;
  const [ax, ay, aw, ah] = card.art_rect, W = card.width, H = card.height;
  const cw = canvas.width, ch = canvas.height;
  const sx = ax/W*cw, sWidth = aw/W*cw, sHeight = sWidth*.75, sy = Math.max(0, (ay + ah*.46)/H*ch - sHeight/2);
  const ov = stage.querySelector('canvas.popout-layer');
  const k = ov ? ov.width/stage.clientWidth : 0, cssK = card3d.offsetWidth/cw;
  const out = document.createElement('canvas'); out.width = 160; out.height = 120;
  const g = out.getContext('2d');
  const eye = [.45, -.3];
  FINISHES.forEach((f, i) => {
    holo.render(renderState(eye, eye, eye, 2.4, 10, i, [0, 0]));
    g.clearRect(0, 0, 160, 120);
    g.drawImage(canvas, sx, sy, sWidth, sHeight, 0, 0, 160, 120);
    if (ov) g.drawImage(ov, (card3d.offsetLeft + sx*cssK)*k, (card3d.offsetTop + sy*cssK)*k, sWidth*cssK*k, sHeight*cssK*k, 0, 0, 160, 120);
    sw[i].style.setProperty('--img', `url(${out.toDataURL('image/jpeg', .82)})`);
    sw[i].style.setProperty('--fx', 'none');
  });
}
function staticSwatches(card) {
  [...$('fin').querySelectorAll('.sw')].forEach((s, i) => { s.style.setProperty('--img', `url("${card.thumb}")`); s.style.setProperty('--fx', FX[i]); });
}

// ---------- summon bar / title ----------
function renderStars(card) {
  const g = levelGlyph(skin);
  $('stars').innerHTML = Array.from({ length: card.level ?? 0 }, () => `<svg viewBox="0 0 24 24" aria-hidden="true">${g}</svg>`).join('');
  $('stars').setAttribute('aria-label', card.level ? `Lv ${card.level}` : '');
}
function renderInfo(card) {
  $('nm').textContent = card.name_en ?? card.name_ja;
  $('nmja').textContent = card.name_ja ?? card.subtitle ?? '';
  $('stat').innerHTML = card.atk == null ? '' : `<span><b>ATK</b>${card.atk}</span><i></i><span><b>DEF</b>${card.def}</span>`;
  $('tja').textContent = card.name_ja || card.name_en;
  $('tzh').textContent = card.name_zh || card.subtitle || '';
  renderStars(card);
  document.title = `${card.name_en ?? card.name_ja} · Holo Card Forge`;
}
function replay(el, cls) {
  if (REDUCED) return;
  el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
}

// ---------- open a card ----------
async function open(slug) {
  const card = allCards.find(c => c.slug === slug) ?? allCards[0];
  if (!card) { statusEl.textContent = '没有可用的卡'; return; }
  const token = ++openToken, themeChanged = card.theme !== current?.theme;
  current = card;
  await setSkin(wantedSkin(card));
  if (token !== openToken) return;
  if (themeChanged) { renderThumbs(); renderThemes(); } else markThumb();
  renderInfo(card);
  summon3d.show(card);
  replay($('summon'), 'in'); replay(stage, 'rise');

  const init = firstOpen; firstOpen = false;
  const fid = (init && Q.get('finish')) || card.finish || 'common';
  setFinish(Math.max(0, FINISHES.findIndex(f => f.id === fid)));
  const tid = (init && Q.get('text')) || 'grimoire';
  setTextMode(Math.max(0, TEXT_MODES.findIndex(m => m.id === tid)), false);
  bgAnim = BG_ANIM[card.slug] ?? [0, .5, .5, .5];

  target.x = target.y = rot.x = rot.y = 0; flip = flipTarget = 0; lastInput = performance.now();
  springs.mon = { p: [0, 0], v: [0, 0] }; springs.text = { p: [0, 0], v: [0, 0] };
  if (POSE) {
    const [px, py, d, f] = POSE.split(',').map(Number);
    S.sway = false; target.x = rot.x = px || 0; target.y = rot.y = py || 0; lastInput = Infinity;
    if (!Number.isNaN(d)) S.depth = d;
    if (f) flip = flipTarget = 180;
    syncRows(); renderToggles();
  }
  holo = null;
  statusEl.textContent = '';

  if (card.static) {
    staticCard = true; clearOverlay();
    const st = card.static;
    card3d.style.setProperty('--card-ar', `${st.width} / ${st.height}`);
    card3d.classList.add('flat');
    canvas.hidden = true; flat.hidden = false; $('fx').hidden = false; $('sheen').hidden = false;
    flat.src = card.theme.base + st.card;
    $('back').hidden = true;
    setWall(card.theme.base + st.scene);
    $('textGroup').hidden = true;
    staticSwatches(card);
    return ready();
  }

  staticCard = false;
  card3d.classList.remove('flat');
  canvas.hidden = false; flat.hidden = true; flat.removeAttribute('src'); $('fx').hidden = true; $('sheen').hidden = true;
  const base = `${card.theme.base}${card.slug}/`;
  let data;
  try { data = windowed(await getJSON(`${base}card.json`)); } catch (err) { statusEl.textContent = '读取失败'; console.error(err); return ready(); }
  if (token !== openToken) return;
  card3d.style.setProperty('--card-ar', `${data.width} / ${data.height}`);
  setWall(base + data.layers.background);
  if (card.theme.back) { $('back').src = card.theme.back; $('back').hidden = false; } else $('back').hidden = true;
  try {
    const h = await createHolo(canvas, base, data);
    if (token !== openToken) return;
    holo = h;
    $('textGroup').hidden = !holo.hasText;
    requestAnimationFrame(() => { if (holo === h) finishSwatches(data); });
  } catch (err) { statusEl.textContent = `渲染失败：${err.message}`; console.error(err); }
  startIntro(250);
  ready();
}

// ---------- loader: first visit only (?loader forces it), never under reduced motion ----------
let seen = false;
try { seen = Boolean(localStorage.getItem('hcf-seen')); localStorage.setItem('hcf-seen', '1'); } catch {}
const loader = $('loader');
let readyResolve; const readyP = new Promise(r => { readyResolve = r; });
function ready() { readyResolve(); }
if ((Q.has('loader') || !seen) && !REDUCED) {
  loader.classList.add('show');
  let n = 1;
  const tick = setInterval(() => { n = Math.min(6, n + 1); $('ct').textContent = String(n).padStart(2, '0'); if (n >= 6) clearInterval(tick); }, 170);
  Promise.all([new Promise(r => setTimeout(r, 1050)), Promise.race([readyP, new Promise(r => setTimeout(r, 4000))])]).then(() => {
    $('ct').textContent = '06'; loader.classList.add('out');
    loader.addEventListener('animationend', function done(e) { if (e.target !== loader) return; loader.classList.remove('show', 'out'); loader.removeEventListener('animationend', done); });
  });
}

// ---------- helpers ----------
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function radioKeys(box) {
  box.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    const items = [...box.querySelectorAll('button:not([data-add])')], i = items.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = items[(i + d + items.length) % items.length]; n.focus(); n.click();
  });
}

// ---------- boot ----------
syncRows();
applyDim();
const defaultSlug = () => {
  const bySkin = skinOverride && themes.find(t => t.skin === skinOverride);
  return (bySkin ?? themes.find(t => t.id === 'duel-monsters') ?? themes[0])?.cards[0]?.slug;
};
const route = () => open(location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : defaultSlug());
window.addEventListener('hashchange', route);
if (!allCards.length) { await setSkin(skinOverride ?? 'neutral'); statusEl.textContent = '没有可用的卡'; ready(); }
else route();
renderSkinChips();
kick();
