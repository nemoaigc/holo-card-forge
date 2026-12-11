// The detected art window (pipeline/rewindow.py) for the 2D viewer.
//
// card.json keeps art_rect as the coordinate frame of the older layers ("art px"), and adds `window_box` (the inner
// edge of the printed bevel, pixel box) with the art layers extended to it in layers/window/. Where the two differ
// noticeably (Obelisk, Dark Magician Girl: the old art_rect lay up to 80 px inside the bevel, so the ui layer kept a
// ring of printed art), the viewer switches to the window: art_rect := window_box, the art layers := layers/window/,
// and everything that was in art px is shifted (`artShift`, see rigs.js). Cards whose window matches art_rect within
// a few px render exactly as before.
const LAYERS = ['ui', 'ui_clean', 'background', 'monster', 'structure', 'depth', 'bg_depth'];

export function windowed(card, tol = 3) {
  const box = card.window_box, wl = card.window_layers;
  if (!box || !wl || new URLSearchParams(location.search).get('window') === '0') return card;
  const [ax, ay, aw, ah] = card.art_rect;
  const [x0, y0, x1, y1] = box;
  if (Math.max(Math.abs(x0 - ax), Math.abs(y0 - ay), Math.abs(x1 - ax - aw), Math.abs(y1 - ay - ah)) <= tol) return card;
  const layers = { ...card.layers };
  for (const k of LAYERS) if (layers[k]) layers[k] = `${wl.dir}/${k}.png`;
  const [ox, oy] = wl.art_offset;
  const parts = card.parts && {
    ...card.parts,
    items: card.parts.items.map(it => ({ ...it, bbox: [it.bbox[0] + ox, it.bbox[1] + oy, it.bbox[2] + ox, it.bbox[3] + oy] })),
  };
  return { ...card, art_rect: [x0, y0, x1 - x0, y1 - y0], layers, parts,
    artShift: { ox, oy, aw, ah, ww: x1 - x0, wh: y1 - y0 } };
}
