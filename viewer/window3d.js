// "Window" 3D: the art window is a recessed opening in the card and the background scene has real depth behind it.
// This module prepares one small texture for holo.js:
//   R = background scene depth (layers/bg_depth.png, white = near the window plane, black = far away)
//   G = the monster's soft shadow matte (its alpha, heavily blurred), cast onto the scene and onto the frame
//   B = smoothed monster depth for its volumetric parallax
// Shading parameters live here too so the look can be tuned without touching the shader.

export const WINDOW3D = {
  far: .13,       // parallax of the farthest scene point per unit eye offset (art-window widths)
  near: .12,      // depth of the nearest scene point below the window plane (0 = flush with the opening)
  steps: 20,      // ray-march steps through the depth field (occlusion between near and far planes)
  wall: .07,      // thickness of the recess walls (art-window widths)
  shadow: .42,    // monster shadow strength on the scene
  frameShadow: .38,
  haze: .2,       // far planes slightly darker/desaturated: aerial perspective
};

function draw(img, w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
  x.drawImage(img, 0, 0, w, h);
  return c;
}

// Soft blur by repeated halving then one smooth upscale (no canvas filter needed; works in every browser).
function soft(img, w, h, min) {
  let src = img, sw = img.width, sh = img.height;
  while (sw > min) { sw = Math.max(min, sw >> 1); sh = Math.max(1, Math.round(img.height*sw/img.width)); src = draw(src, sw, sh); }
  return draw(src, w, h).getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
}

// B = the monster depth map, smoothed so that its parallax never folds over itself at depth steps (the raw map
// duplicated the neck outline of Blue-Eyes at strong tilts).
export function sceneTexture(bgDepth, monster, monDepth) {
  const N = 512;
  const out = draw(bgDepth || monster, N, N);
  const ctx = out.getContext('2d', { willReadFrequently: true });
  const px = ctx.getImageData(0, 0, N, N);
  const sh = soft(monster, N, N, 48);
  const md = monDepth ? soft(monDepth, N, N, 96) : null;
  for (let i = 0; i < px.data.length; i += 4) {
    if (!bgDepth) px.data[i] = 0;
    px.data[i + 1] = sh[i + 3];
    px.data[i + 2] = md ? md[i] : 0;
    px.data[i + 3] = 255;
  }
  ctx.putImageData(px, 0, 0);
  return out;
}
