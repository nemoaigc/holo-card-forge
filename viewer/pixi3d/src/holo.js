// Secret Rare foil (port of finish 2 in viewer/holo.js) as a PixiJS 3D shader bit.
// It runs after lighting and keys the rainbow off the real reflection vector, so it moves with the card's
// actual orientation and the camera, not a faked eye uniform. foilMix.rgb picks fx.png channels
// (r name bar, g frame, b text box); foilMix.w is the surface's height/width for square hatch lines.

const glsl = `{
  vec3 R = reflect(-viewDir, normal);
  vec2 fuv = vUV;
  float m = dot(sampleFoilMask(fuv).rgb, material.foilMix.rgb);
  float phase = dot(fuv, vec2(.9, .55 * material.foilMix.w)) * 1.6 + R.x * 2.2 + R.y * 1.4;
  float wide = pow(max(0., 1. - abs(fract(phase) - .5) * 2.), 1.6);
  vec2 q = fuv * vec2(1., material.foilMix.w);
  float l1 = .5 + .5 * sin(dot(q, vec2(.7071, -.7071)) * 260.);
  float l2 = .5 + .5 * sin(dot(q, vec2(.7071, .7071)) * 260.);
  float pat = pow(max(l1, l2), 3.);
  vec3 rb = clamp(abs(fract(phase * 2.3 + fuv.y * 1.5 + vec3(0., .333, .667)) * 6. - 3.) - 1., 0., 1.);
  finalColor = mix(finalColor, finalColor * (.5 + rb * .8) + rb * .18, pat * (.3 + .7 * wide) * .85 * material.foil * m);
}`;

const wgsl = `{
  let R = reflect(-viewDir, normal);
  let fuv = input.vUV;
  let m = dot(sampleFoilMask(fuv).rgb, material.foilMix.rgb);
  let phase = dot(fuv, vec2<f32>(.9, .55 * material.foilMix.w)) * 1.6 + R.x * 2.2 + R.y * 1.4;
  let wide = pow(max(0., 1. - abs(fract(phase) - .5) * 2.), 1.6);
  let q = fuv * vec2<f32>(1., material.foilMix.w);
  let l1 = .5 + .5 * sin(dot(q, vec2<f32>(.7071, -.7071)) * 260.);
  let l2 = .5 + .5 * sin(dot(q, vec2<f32>(.7071, .7071)) * 260.);
  let pat = pow(max(l1, l2), 3.);
  let rb = clamp(abs(fract(vec3<f32>(phase * 2.3 + fuv.y * 1.5) + vec3<f32>(0., .333, .667)) * 6. - 3.) - 1., vec3<f32>(0.), vec3<f32>(1.));
  finalColor = mix(finalColor, finalColor * (.5 + rb * .8) + rb * .18, pat * (.3 + .7 * wide) * .85 * material.foil * m);
}`;

export const foilBit = {
  name: 'secretFoil',
  bindings: { material: { foil: 'f32', foilMix: 'vec4<f32>' } },
  textures: ['foilMask'],
  gl: { fragment: { lobePostLighting: glsl } },
  gpu: { fragment: { lobePostLighting: wgsl } },
};

// Window clip: anything behind the card face (card-local z < 0) is only visible through the art window.
// A thin card cannot hide a 0.6-deep box at 45°, so fragments whose line of sight crosses the card plane
// outside the window are dropped: hard, with a ~1.5 px coverage ramp at the window's edge (screen-space distance
// from fwidth), so the cut is antialiased like the printed bevel around it. clipR0..2: world → card-local rotation
// rows; clipCam: camera in card space; clipWin: window left, top, right, bottom (card space).
// clipArt (card space, like clipWin) and clipFade.y pick a ring mode for parts behind the card: 1 = keep only what is
// seen through the old art rect (the body at rest, so the ring between art rect and window shows the print),
// 2 = keep only the ring (the printed ring itself). clipFade.z = 1 (review only): drop everything in front of the
// card plane, to see what is still inside the window.
// clipShade (w = 1 on): below the card plane the colour darkens with depth, x = darkest factor, reached between
// depth y and z (card units): the hole is dark further down, and the body rises out of that dark.
const clipGl = {
  material: `{
    vec3 P = vec3(dot(material.clipR0.xyz, vPosition), dot(material.clipR1.xyz, vPosition), dot(material.clipR2.xyz, vPosition));
    vec3 C = material.clipCam.xyz;
    vec2 X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    vec2 fw = max(fwidth(X), vec2(1e-6));
    if (P.z < -.002) {
      float e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
      if (e < -1.) discard;
      bool inArt = X.x > material.clipArt.x && X.x < material.clipArt.z && X.y < material.clipArt.y && X.y > material.clipArt.w;
      if (material.clipFade.y > .5 && material.clipFade.y < 1.5 && !inArt) discard;
      if (material.clipFade.y > 1.5 && inArt) discard;
    }
    if (material.clipFade.z > .5 && P.z > -.002) discard;
  }`,
  end: `{
    vec3 P = vec3(dot(material.clipR0.xyz, vPosition), dot(material.clipR1.xyz, vPosition), dot(material.clipR2.xyz, vPosition));
    vec3 C = material.clipCam.xyz;
    vec2 X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    vec2 fw = max(fwidth(X), vec2(1e-6));
    float e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
    if (P.z < -.002) alpha *= clamp(e * .5 + .5, 0., 1.);
    if (material.clipShade.w > .5) finalColor *= mix(1., material.clipShade.x, smoothstep(material.clipShade.y, material.clipShade.z, -P.z));
  }`,
};
const clipGpu = {
  material: `{
    let P = vec3<f32>(dot(material.clipR0.xyz, input.vPosition), dot(material.clipR1.xyz, input.vPosition), dot(material.clipR2.xyz, input.vPosition));
    let C = material.clipCam.xyz;
    let X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    let fw = max(fwidth(X), vec2<f32>(1e-6));
    let e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
    let inArt = X.x > material.clipArt.x && X.x < material.clipArt.z && X.y < material.clipArt.y && X.y > material.clipArt.w;
    if (P.z < -.002 && e < -1.) { discard; }
    if (P.z < -.002 && material.clipFade.y > .5 && material.clipFade.y < 1.5 && !inArt) { discard; }
    if (P.z < -.002 && material.clipFade.y > 1.5 && inArt) { discard; }
    if (material.clipFade.z > .5 && P.z > -.002) { discard; }
  }`,
  end: `{
    let P = vec3<f32>(dot(material.clipR0.xyz, input.vPosition), dot(material.clipR1.xyz, input.vPosition), dot(material.clipR2.xyz, input.vPosition));
    let C = material.clipCam.xyz;
    let X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
    let fw = max(fwidth(X), vec2<f32>(1e-6));
    let e = min(min(X.x - material.clipWin.x, material.clipWin.z - X.x) / fw.x, min(material.clipWin.y - X.y, X.y - material.clipWin.w) / fw.y);
    if (P.z < -.002) { alpha *= clamp(e * .5 + .5, 0., 1.); }
    if (material.clipShade.w > .5) { finalColor *= mix(1., material.clipShade.x, smoothstep(material.clipShade.y, material.clipShade.z, -P.z)); }
  }`,
};
export const windowClipBit = {
  name: 'windowClip',
  bindings: { material: { clipR0: 'vec4<f32>', clipR1: 'vec4<f32>', clipR2: 'vec4<f32>', clipCam: 'vec4<f32>', clipWin: 'vec4<f32>', clipArt: 'vec4<f32>', clipFade: 'vec4<f32>', clipShade: 'vec4<f32>' } },
  gl: { fragment: clipGl },
  gpu: { fragment: clipGpu },
};
