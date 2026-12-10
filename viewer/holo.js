// YGO 2.5D holo card renderer (WebGL1).
// Layers: background (inside art window) → ui (frame/text) → monster (parallax, may pop out) →
// rarity finish (masks from layers/fx.png: R name lettering, G frame, B text boxes) → contour glow → glare.
// Coordinates: p = card UV with y pointing down; textures are uploaded without flipping.

export const FINISHES = [
  { id: 'common',   label: '普通',        en: 'Common' },
  { id: 'ultra',    label: '金字 UR',     en: 'Ultra Rare' },
  { id: 'secret',   label: '秘闪',        en: 'Secret Rare' },
  { id: 'ultimate', label: '浮雕',        en: 'Ultimate Rare' },
  { id: 'gold',     label: '全金',        en: 'Premium Gold' },
  { id: 'starlight',label: '星光',        en: 'Starlight Rare' },
  { id: 'ghost',    label: '幽灵',        en: 'Ghost Rare' },
  { id: 'quarter',  label: '25 周年碎钻', en: 'Quarter Century' },
];

const VERT = `attribute vec2 pos; varying vec2 vP;
void main(){ vP = vec2(pos.x*.5+.5, .5-pos.y*.5); gl_Position = vec4(pos,0.,1.); }`;

const FRAG = `precision highp float;
varying vec2 vP;
uniform sampler2D uUi, uBg, uMon, uStr, uFx;
uniform vec4 uArt, uPop, uTouch;
uniform vec2 uEye, uPx;
uniform float uAspect, uDepth, uGlow, uFoil, uBgPar, uFinish, uTime, uRadius;

const vec3 LUMA = vec3(.299, .587, .114);
const vec3 GOLD = vec3(1., .76, .33);
const vec3 SILVER = vec3(.86, .89, .95);

vec3 spectrum(float t){ return .5 + .5*cos(6.28318*(t + vec3(0., .33, .67))); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
float inside01(vec2 a){ return step(0.,a.x)*step(a.x,1.)*step(0.,a.y)*step(a.y,1.); }
float rectMask(vec2 p, vec4 r, float f){
  vec2 lo = smoothstep(r.xy - f, r.xy, p), hi = 1. - smoothstep(r.zw, r.zw + f, p);
  return lo.x*lo.y*hi.x*hi.y;
}
float roundedCard(vec2 p){
  vec2 q = abs((p - .5)*vec2(1., uAspect)) - (vec2(.5, .5*uAspect) - uRadius);
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRadius;
  return 1. - smoothstep(-uPx.x, uPx.x, d);
}
bool is(float id){ return abs(uFinish - id) < .5; }

// Shared parallax mapping so relief/finishes can resample the art consistently.
vec2 bgUV(vec2 a){ float zoom = 1.05 + .15*uBgPar; return (a - .5)/zoom + .5 - uEye*.075*uBgPar; }
float anchorW(vec2 a){
  float w = 1.;
  w *= 1. - uTouch.x*(1. - smoothstep(0., .5, a.x));
  w *= 1. - uTouch.z*smoothstep(.5, 1., a.x);
  w *= 1. - uTouch.y*(1. - smoothstep(0., .5, a.y));
  w *= 1. - uTouch.w*smoothstep(.5, 1., a.y);
  return w;
}
vec2 monUV(vec2 a){ return a + uEye*.022*uDepth*anchorW(a); }
float artLum(vec2 a){
  vec4 m = texture2D(uMon, clamp(monUV(a), 0., 1.));
  vec3 b = texture2D(uBg, clamp(bgUV(a), 0., 1.)).rgb;
  return dot(mix(b, m.rgb, m.a), LUMA);
}

// Metallic foil: keeps the printed tone, tints it, and adds a moving specular streak.
vec3 metal(vec3 base, vec3 tint, float streak, float lift){
  float l = dot(base, LUMA);
  return tint*(lift + (1. - lift)*l*1.35) + vec3(1., .97, .88)*streak;
}
// Foil-stamped lettering: banded metal whose bands slide with the view, so strokes read as shiny metal
// and stay distinct from a plate of similar colour.
vec3 foilLetters(vec2 p, vec3 tint, float streak){
  float s = .5 + .5*sin((p.x*1.2 + p.y*5.)*22. + uEye.x*7. + uEye.y*4.);
  return tint*(.12 + .95*s*s) + vec3(1., .97, .9)*streak*.9;
}

void main(){
  vec2 p = vP;
  float card = roundedCard(p);
  if (card <= 0.) { gl_FragColor = vec4(0.); return; }

  vec2 aSize = uArt.zw - uArt.xy;
  vec2 a = (p - uArt.xy)/aSize;
  float inArt = inside01(a);

  vec3 bg = texture2D(uBg, clamp(bgUV(a), 0., 1.)).rgb;
  vec2 m = monUV(a);
  vec4 mon = texture2D(uMon, clamp(m, 0., 1.));
  mon.a *= inside01(m);
  float allowed = uDepth > 0. ? max(inArt, rectMask(p, uPop, .012)) : inArt;
  mon.a *= allowed;
  vec4 ui = texture2D(uUi, p);
  vec3 fx = texture2D(uFx, p).rgb;
  float nameM = fx.r, frameM = fx.g*(1. - inArt), boxM = fx.b*(1. - inArt);
  float monA = mon.a;

  vec3 col = mix(ui.rgb, bg, inArt*(1. - ui.a));
  col = mix(col, mon.rgb, mon.a);
  float art = max(inArt, monA);              // pixels that show artwork

  // Light model shared by all finishes.
  float phase = dot(p, vec2(.9, .55))*1.6 + uEye.x*1.8 + uEye.y*1.1;
  float band = pow(max(0., 1. - abs(fract(phase) - .5)*2.), 3.);
  vec3 spec = spectrum(phase*1.7);
  float sweepPos = dot(p - .5, normalize(vec2(1., .55))) + (uEye.x*.55 + uEye.y*.35);
  float streak = pow(max(0., 1. - abs(sweepPos)*3.2), 5.);
  float F = uFoil;
  float lum = dot(col, LUMA);
  vec2 cellUV = p*vec2(150., 150.*uAspect);
  vec2 cell = floor(cellUV);

  // ---------- rarity finishes ----------
  float wide = pow(max(0., 1. - abs(fract(phase) - .5)*2.), 1.6);   // broader holo band
  if (is(1.)) {                     // Ultra Rare: gold lettering + rainbow holo art
    col = mix(col, foilLetters(p, GOLD, streak), nameM*F);
    vec3 holo = spectrum(phase*1.7 + lum*.6);
    col = mix(col, col*(.55 + holo*.9) + holo*.12, wide*.75*F*art);
  } else if (is(2.)) {              // Secret Rare: rainbow-silver lettering + diagonal fine-line holo
    col = mix(col, foilLetters(p, mix(SILVER, spec, .6), streak), nameM*F);
    float l1 = .5 + .5*sin(dot(p, normalize(vec2(1., -1.)))*260.);
    float l2 = .5 + .5*sin(dot(p, normalize(vec2(1., 1.)))*260.);
    float pat = pow(max(l1, l2), 3.);
    vec3 rb = spectrum(phase*2.3 + p.y*1.5);
    col = mix(col, col*(.5 + rb*.8) + rb*.18, pat*(.3 + .7*wide)*.85*F*art);
    col += spec*band*.12*F*frameM;
  } else if (is(3.)) {              // Ultimate Rare: embossed relief, muted holo, gold lettering
    vec2 d = uPx/aSize*3.;
    float hx = artLum(a + vec2(d.x, 0.)) - artLum(a - vec2(d.x, 0.));
    float hy = artLum(a + vec2(0., d.y)) - artLum(a - vec2(0., d.y));
    vec2 L = normalize(vec2(-uEye.x, -uEye.y) + vec2(.35, -.55));
    float relief = clamp((hx*L.x + hy*L.y)*7., -1., 1.);
    vec3 muted = mix(col, vec3(lum)*vec3(1.05, .97, .84), .5);
    col = mix(col, muted*(1. + relief*.9) + vec3(max(relief, 0.))*.45*(.4 + .6*band), art*F);
    // Frame relief from the printed frame itself.
    float fx1 = dot(texture2D(uUi, p + vec2(uPx.x*2.5, 0.)).rgb - texture2D(uUi, p - vec2(uPx.x*2.5, 0.)).rgb, LUMA);
    float fy1 = dot(texture2D(uUi, p + vec2(0., uPx.y*2.5)).rgb - texture2D(uUi, p - vec2(0., uPx.y*2.5)).rgb, LUMA);
    col *= 1. + clamp((fx1*L.x + fy1*L.y)*6., -.6, .6)*frameM*F;
    col = mix(col, foilLetters(p, GOLD, streak), nameM*F);
  } else if (is(4.)) {              // Premium Gold: gold frame + bright gold lettering + gold dust in art
    // Brushed gold: printed tone drives depth, fine horizontal grain and a broad moving sheen.
    float grain = .85 + .15*hash(vec2(floor(p.y*900.), floor(p.x*12.)));
    float sheen = .55 + .6*pow(max(0., 1. - abs(sweepPos*1.4)), 2.);
    vec3 goldFrame = GOLD*(.18 + 1.05*pow(lum, 1.15))*grain*sheen + vec3(1., .95, .8)*streak*.5;
    col = mix(col, goldFrame, frameM*.92*F);
    // Engraved lettering: deep gold with a bright lower edge, readable on the gold plate.
    float below = texture2D(uFx, p - vec2(0., uPx.y*2.5)).r;
    vec3 engraved = GOLD*.16 + GOLD*max(0., below - nameM)*1.4;
    col = mix(col, engraved, nameM*F);
    float dust = step(.975, hash(cell))*pow(max(0., sin(hash(cell + 3.)*6.28 + uEye.x*4. + uEye.y*3.)), 6.);
    col += GOLD*dust*1.2*F*art;
    col += GOLD*band*.1*F*art;
  } else if (is(5.)) {              // Starlight Rare: parallel rainbow light-lines over the whole card
    float t = dot(p, normalize(vec2(1., -.38)));
    float lines = pow(.5 + .5*sin(t*520.), 10.);
    vec3 rb = spectrum(t*3. + uEye.x*1.6 + uEye.y*1.2);
    float env = .35 + .65*band;
    col += rb*lines*env*.55*F*(1. - boxM*.6);
    col = mix(col, metal(col, mix(SILVER, rb, .6), streak, .6), nameM*F);
    vec2 c = fract(cellUV) - .5;
    float seed = hash(cell);
    float star = pow(max(0., 1. - abs(c.x)*14.), 10.)*pow(max(0., 1. - abs(c.y)*2.2), 4.)
               + pow(max(0., 1. - abs(c.y)*14.), 10.)*pow(max(0., 1. - abs(c.x)*2.2), 4.);
    col += vec3(star*step(.982, seed)*band*1.4*F);
  } else if (is(6.)) {              // Ghost Rare: silvery holographic art, cold glowing edges
    float g = dot(col, LUMA);
    vec3 ghost = vec3(.78, .87, 1.)*(.25 + g*1.25);
    ghost += spec*band*.3;
    col = mix(col, ghost, art*.92*F);
    col = mix(col, metal(col, SILVER, streak, .6), nameM*F);
  } else if (is(7.)) {              // Quarter Century: diamond-dust glitter across the whole card
    vec2 c = fract(cellUV) - .5;
    float seed = hash(cell), ang = seed*6.28318;
    float facet = pow(max(0., cos(ang + uEye.x*5. + uEye.y*3.5)), 14.);
    float sparkle = facet*smoothstep(.5, .15, length(c));
    vec3 tint = spectrum(seed + phase*.4);
    col += tint*sparkle*(art*1.8 + frameM*1. + boxM*.15)*F;
    col += spec*band*.14*F*art;
    col = mix(col, metal(col, mix(SILVER, spec, .4), streak, .6), nameM*F);
  } else {                          // Common: plain print
    col += spec*band*.04*F*art;
  }

  // ---------- contour glow ----------
  if (uGlow > 0.) {
    float line = texture2D(uStr, clamp(m, 0., 1.)).r*monA;
    float halo = 0.;
    for (int i = 0; i < 8; i++) {
      float ang = float(i)*.7854;
      halo += texture2D(uStr, clamp(m + vec2(cos(ang), sin(ang))*uPx*3.5/aSize, 0., 1.)).r;
    }
    halo = halo/8.*monA;
    vec3 gc = is(6.) ? vec3(.8, .92, 1.) : (is(4.) || is(3.)) ? GOLD : spec*.8 + .35;
    col += gc*(line*1.4 + halo*.9)*uGlow*(.35 + .65*band);
  }

  // Specular glare spot.
  vec2 gp = (p - (.5 - uEye*.55))*vec2(1., uAspect*.75);
  col += vec3(pow(max(0., 1. - length(gp)*1.15), 4.))*.2*(.4 + .6*F);

  gl_FragColor = vec4(clamp(col, 0., 1.)*card, card);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('无法加载 ' + url));
    img.src = url;
  });
}

// Fraction of each window edge (left, top, right, bottom) that the monster touches.
function edgeTouch(img) {
  const n = 256, c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, n, n);
  const d = x.getImageData(0, 0, n, n).data;
  const a = (i, j) => d[(j*n + i)*4 + 3] > 128 ? 1 : 0;
  let l = 0, t = 0, r = 0, b = 0;
  for (let k = 0; k < n; k++) { l += a(1, k); r += a(n - 2, k); t += a(k, 1); b += a(k, n - 2); }
  const f = v => Math.min(1, (v/n)*4);
  return [f(l), f(t), f(r), f(b)];
}

export async function createHolo(canvas, base, card) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) throw new Error('浏览器不支持 WebGL');
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const names = ['ui', 'background', 'monster', 'structure', 'fx'];
  const samplers = ['uUi', 'uBg', 'uMon', 'uStr', 'uFx'];
  const imgs = await Promise.all(names.map(k => card.layers[k] ? loadImage(base + card.layers[k]) : null));
  const touch = edgeTouch(imgs[2]);
  imgs.forEach((img, i) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(prog, samplers[i]), i);
  });

  const U = n => gl.getUniformLocation(prog, n);
  const W = card.width, H = card.height;
  const [ax, ay, aw, ah] = card.art_rect, [px, py, pw, ph] = card.pop_rect;
  gl.uniform4f(U('uArt'), ax/W, ay/H, (ax + aw)/W, (ay + ah)/H);
  gl.uniform4f(U('uPop'), px/W, py/H, (px + pw)/W, (py + ph)/H);
  gl.uniform4f(U('uTouch'), ...touch);
  gl.uniform1f(U('uAspect'), H/W);
  gl.uniform1f(U('uRadius'), .032);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth*dpr), h = Math.round(canvas.clientHeight*dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(U('uPx'), 1/w, 1/h);
  }

  return {
    touch,
    render(s) {
      resize();
      gl.uniform2f(U('uEye'), s.eye[0], s.eye[1]);
      gl.uniform1f(U('uDepth'), s.depth);
      gl.uniform1f(U('uGlow'), s.glow);
      gl.uniform1f(U('uFoil'), s.foil);
      gl.uniform1f(U('uBgPar'), s.bgPar);
      gl.uniform1f(U('uFinish'), s.finish);
      gl.uniform1f(U('uTime'), s.time || 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
