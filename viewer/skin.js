// Skin = a JSON token file (viewer/skins/<id>.json) written onto :root as CSS variables.
// style.css only reads variables; [data-tone] picks the few light/dark structural variants.
import { ICON_SETS, LEVEL_GLYPHS, ORNAMENTS, LOADER_MARKS, svg } from './icons.js';

export const SKIN_IDS = ['ygo', 'neutral'];
const FALLBACK = 'neutral';
const cache = new Map();

export function loadSkin(id) {
  if (!SKIN_IDS.includes(id)) id = FALLBACK;
  if (!cache.has(id)) cache.set(id, fetch(`skins/${id}.json`).then(r => {
    if (!r.ok) throw new Error(`skin ${id}: ${r.status}`);
    return r.json();
  }));
  return cache.get(id);
}

const px = v => `${v}px`;
export function skinVars(s) {
  const c = s.color, f = s.font, m = s.material, w = s.wallpaper, mo = s.motion, tex = m.panelTexture;
  return {
    '--ink': c.ink, '--ink-2': c.ink2, '--fg': c.fg, '--mut': c.muted, '--line': c.line, '--line-2': c.line2,
    '--material': c.material, '--material-dim': c.materialDim,
    '--accent': c.accent, '--accent-fg': c.accentFg, '--accent-soft': c.accentSoft,
    '--on-wall': c.onWall, '--scrim': c.scrim,
    '--font-display': f.display.stack, '--font-text': f.text.stack, '--font-cjk': f.cjk.stack, '--mono': f.mono.stack,
    '--display-weight': String(f.display.weight ?? 600), '--display-style': f.display.italic ? 'italic' : 'normal',
    '--display-case': f.display.case ?? 'none', '--display-track': f.display.tracking ?? '0',
    '--panel-bg': m.panelBg, '--panel-blur': px(m.panelBlur), '--panel-edge': m.panelEdge,
    '--panel-tex': tex ? `url("${new URL(tex.src, location.href)}")` : 'none',
    '--panel-tex-blend': tex?.blend ?? 'normal', '--panel-tex-op': String(tex?.opacity ?? 0), '--panel-tex-tile': px(tex?.tile ?? 360),
    '--row-bg': m.rowBg, '--row-fill': m.rowFill,
    '--r-panel': px(m.radius.panel), '--r-ctl': px(m.radius.control), '--r-thumb': px(m.radius.thumb),
    '--icon-stroke': String(s.icon.stroke),
    '--wall-darken': String(w.darken), '--wall-blur': px(w.blur), '--wall-sat': String(w.saturate),
    '--wall-vignette': w.vignette ? '1' : '0',
    '--ease': mo.ease, '--dur': `${mo.base}s`, '--dur-summon': `${mo.summon}s`, '--dur-ctl': `${mo.control}s`,
  };
}

export function applySkin(s, root = document.documentElement) {
  for (const [k, v] of Object.entries(skinVars(s))) root.style.setProperty(k, v);
  root.dataset.skin = s.id;
  root.dataset.tone = s.tone;
  root.style.colorScheme = s.tone === 'light' ? 'light' : 'dark';
  paint(s);
}

export const icons = s => ICON_SETS[s.icon.set] ?? ICON_SETS['geometric-line'];
export const levelGlyph = s => LEVEL_GLYPHS[s.icon.levelGlyph] ?? LEVEL_GLYPHS.diamond;

// Re-draw everything whose drawing depends on the skin (icons, ornaments, loader mark).
export function paint(s, scope = document) {
  const set = icons(s);
  scope.querySelectorAll('[data-i]').forEach(el => { el.innerHTML = svg(set[el.dataset.i] ?? ''); });
  scope.querySelectorAll('[data-orn]').forEach(el => { el.innerHTML = ORNAMENTS[s.icon.ornament] ?? ORNAMENTS.rule; });
  scope.querySelectorAll('[data-mark]').forEach(el => { el.innerHTML = LOADER_MARKS[s.loader.mark] ?? LOADER_MARKS['card-outline']; });
}
