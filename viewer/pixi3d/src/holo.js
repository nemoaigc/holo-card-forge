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
// outside the window are discarded. clipR0..2: world → card-local rotation rows; clipCam: camera in card space;
// clipWin: window left, top, right, bottom (card space).
// clipArt (card space, like clipWin) and clipFade.y pick a ring mode for parts behind the card: 1 = keep only what is
// seen through the old art rect (the body at rest, so the ring between art rect and window shows the print),
// 2 = keep only the ring (the printed ring itself). clipFade.x > 0: a part in front of the card that is seen over the
// frame fades in over that depth as it comes forward (no hard pop where a wide body clears the card plane).
// clipFade.z = 1 (review only): drop everything in front of the card plane, to see what is still inside the window.
export const windowClipBit = {
  name: 'windowClip',
  bindings: { material: { clipR0: 'vec4<f32>', clipR1: 'vec4<f32>', clipR2: 'vec4<f32>', clipCam: 'vec4<f32>', clipWin: 'vec4<f32>', clipArt: 'vec4<f32>', clipFade: 'vec4<f32>' } },
  gl: { fragment: { material: `{
    vec3 P = vec3(dot(material.clipR0.xyz, vPosition), dot(material.clipR1.xyz, vPosition), dot(material.clipR2.xyz, vPosition));
    vec3 C = material.clipCam.xyz;
    if (P.z < -.002) {
      vec2 X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
      if (X.x < material.clipWin.x || X.x > material.clipWin.z || X.y > material.clipWin.y || X.y < material.clipWin.w) discard;
      bool inArt = X.x > material.clipArt.x && X.x < material.clipArt.z && X.y < material.clipArt.y && X.y > material.clipArt.w;
      if (material.clipFade.y > .5 && material.clipFade.y < 1.5 && !inArt) discard;
      if (material.clipFade.y > 1.5 && inArt) discard;
    }
    if (material.clipFade.z > .5 && P.z > -.002) discard;
  }`, end: `{
    if (material.clipFade.x > 0.) {
      vec3 P = vec3(dot(material.clipR0.xyz, vPosition), dot(material.clipR1.xyz, vPosition), dot(material.clipR2.xyz, vPosition));
      vec3 C = material.clipCam.xyz;
      if (P.z > -.002) {
        vec2 X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
        if (X.x < material.clipWin.x || X.x > material.clipWin.z || X.y > material.clipWin.y || X.y < material.clipWin.w) alpha *= smoothstep(0., material.clipFade.x, P.z);
      }
    }
  }` } },
  gpu: { fragment: { material: `{
    let P = vec3<f32>(dot(material.clipR0.xyz, input.vPosition), dot(material.clipR1.xyz, input.vPosition), dot(material.clipR2.xyz, input.vPosition));
    let C = material.clipCam.xyz;
    if (P.z < -.002) {
      let X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
      if (X.x < material.clipWin.x || X.x > material.clipWin.z || X.y > material.clipWin.y || X.y < material.clipWin.w) { discard; }
      let inArt = X.x > material.clipArt.x && X.x < material.clipArt.z && X.y < material.clipArt.y && X.y > material.clipArt.w;
      if (material.clipFade.y > .5 && material.clipFade.y < 1.5 && !inArt) { discard; }
      if (material.clipFade.y > 1.5 && inArt) { discard; }
    }
    if (material.clipFade.z > .5 && P.z > -.002) { discard; }
  }`, end: `{
    if (material.clipFade.x > 0.) {
      let P = vec3<f32>(dot(material.clipR0.xyz, input.vPosition), dot(material.clipR1.xyz, input.vPosition), dot(material.clipR2.xyz, input.vPosition));
      let C = material.clipCam.xyz;
      if (P.z > -.002) {
        let X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
        if (X.x < material.clipWin.x || X.x > material.clipWin.z || X.y > material.clipWin.y || X.y < material.clipWin.w) { alpha *= smoothstep(0., material.clipFade.x, P.z); }
      }
    }
  }` } },
};
