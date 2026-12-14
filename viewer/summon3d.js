// 3D summon inside the v3 viewer: cards with a PixiJS rig (cards/pixi3d/<slug>.json + layers/pixi3d/) get a summon
// button; it opens the pixi3d page in an overlay frame over the wall. Nothing of PixiJS loads until that click, and
// closing drops the frame (and its GPU context) again. pixi3d/cards.json lists the rigged cards, so the
// others cost one small shared request and no 404s.
const has = new Map();   // slug → Promise<{ mode } | null>
let index = null;
function seen(slug, set) {
  const k = 'hcf-s3d-seen';
  try {
    const s = new Set(JSON.parse(localStorage.getItem(k) || '[]'));
    if (!set) return s.has(slug);
    s.add(slug); localStorage.setItem(k, JSON.stringify([...s]));
  } catch { return true; }
}

function probe(card) {
  if (card.static || !card.theme?.base?.includes('/jobs/')) return Promise.resolve(null);
  if (!has.has(card.slug)) has.set(card.slug, (async () => {
    try {
      index ??= fetch('pixi3d/cards.json').then(r => r.ok ? r.json() : { cards: [] }).then(j => new Set(j.cards), () => new Set());
      if (!(await index).has(card.slug)) return null;
      const [cfg, layers] = await Promise.all([
        fetch(`../cards/pixi3d/${card.slug}.json`).then(r => r.ok ? r.json() : null),
        fetch(`${card.theme.base}${card.slug}/layers/pixi3d/layers.json`, { method: 'HEAD' }).then(r => r.ok),
      ]);
      if (!cfg || !layers) return null;
      // a giant with a climb set rises out of the window laid flat; everything else flies out of it
      return { mode: cfg.viewer?.motion === 'giant' && cfg.viewer?.climb ? 'climb' : '' };
    } catch { return null; }
  })());
  return has.get(card.slug);
}

export function createSummon3d({ button, overlay, back, replay, wait, onChange }) {
  let card = null, frame = null, pushed = false;
  const isOpen = () => !!frame;

  async function show(c) {
    card = c;
    if (frame) { pushed = false; close(); }
    button.hidden = true; button.classList.remove('hello');
    const ok = await probe(c);
    if (card !== c) return;
    button.hidden = !ok;
    // the first time a card can summon, one sweep of light over the button; never again
    if (ok && !seen(c.slug)) { void button.offsetWidth; button.classList.add('hello'); seen(c.slug, true); }
  }

  async function open() {
    const c = card, info = c && await probe(c);
    if (!info || frame) return;
    overlay.hidden = false; wait.textContent = ''; wait.hidden = false;
    frame = document.createElement('iframe');
    frame.title = c.name_en ?? c.slug;
    frame.allow = 'fullscreen';
    frame.src = `pixi3d/?embed=1${info.mode ? `&mode=${info.mode}` : ''}#${encodeURIComponent(c.slug)}`;
    overlay.prepend(frame);
    document.documentElement.classList.add('s3d-on');
    history.pushState({ s3d: 1 }, '', location.href); pushed = true;
    onChange?.(true);
    frame.focus();
  }

  function close() {
    if (!frame) return;
    frame.remove(); frame = null;
    overlay.hidden = true;
    document.documentElement.classList.remove('s3d-on');
    onChange?.(false);
    button.focus({ preventScroll: true });
  }
  // the back button / gesture closes it; our own back control goes through history so the two stay in step
  const leave = () => { if (pushed) history.back(); else close(); };

  addEventListener('popstate', () => { pushed = false; close(); });
  addEventListener('message', e => {
    if (e.origin !== location.origin || e.data?.hcf !== 's3d' || !frame || e.source !== frame.contentWindow) return;
    if (e.data.state === 'ready') wait.hidden = true;
    if (e.data.state === 'error') wait.textContent = '加载失败';
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && frame) leave(); });
  button.addEventListener('click', open);
  back.addEventListener('click', leave);
  replay.addEventListener('click', () => frame?.contentWindow.postMessage({ hcf: 'replay' }, location.origin));
  const available = () => !button.hidden;
  return { show, isOpen, open, available };
}
