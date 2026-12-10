// Optional: drive the multi-plane rig's in-plane bone channels from a local Spine 4.3 skeleton.
// Nothing Spine ships with the repo: the runtime (viewer/spine/spine-webgl-4.3.13.min.js) and the exported
// skeleton (cards/jobs/<slug>/spine/) only exist on a machine with a Spine licence. Without them this import
// fails and the page keeps its own skeleton + spring behaviour.
//
// Spine supplies the per-bone world-rotation deltas (its clips plus its physics constraints on wing fingers,
// tail and neck); our rig converts them to local rz and keeps the depth channels (rx, ry, tz) for itself.

const CLIP = { roar: 'roar', flap: 'flap', tail: 'tail_whip', lunge: 'lunge' };

function loadScript(src) {
  return new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => fail(new Error('no Spine runtime at ' + src));
    document.head.appendChild(s);
  });
}

export async function createSpineDriver(job, slug, space, motion) {
  if (!window.spine) await loadScript(new URL('../../spine/spine-webgl-4.3.13.min.js', import.meta.url).href);
  const spine = window.spine;
  const [json, atlasText] = await Promise.all([
    fetch(`${job}spine/${slug}.json`).then(r => { if (!r.ok) throw new Error('no Spine skeleton'); return r.json(); }),
    fetch(`${job}spine/${slug}.atlas`).then(r => r.text()),
  ]);
  const atlas = new spine.TextureAtlas(atlasText);
  for (const page of atlas.pages) page.setTexture(new spine.FakeTexture({ width: 1, height: 1 }));
  const data = new spine.SkeletonJson(new spine.AtlasAttachmentLoader(atlas)).readSkeletonData(json);
  const sk = new spine.Skeleton(data);
  const sd = new spine.AnimationStateData(data);
  sd.defaultMix = .25;
  const st = new spine.AnimationState(sd);
  st.setAnimation(0, 'idle', true);
  sk.updateWorldTransform(spine.Physics.reset);

  const ids = motion.skel.bones.map(b => b.id).filter(id => sk.findBone(id));
  const wrot = b => Math.atan2(b.appliedPose.c, b.appliedPose.a);
  const rest = {};
  for (const id of ids) { const b = sk.findBone(id); rest[id] = { r: wrot(b), x: b.appliedPose.worldX, y: b.appliedPose.worldY }; }
  const ext = {};
  for (const id of ids) ext[id] = { rz: 0, tx: 0, ty: 0 };
  motion.external = ext;

  const trigger = motion.trigger.bind(motion);
  motion.trigger = (name, A, speed) => {
    const a = trigger(name, A, speed);
    if (CLIP[name] && data.findAnimation(CLIP[name])) {
      const e = st.setAnimation(1, CLIP[name], false);
      e.mixDuration = .2;
      e.timeScale = speed || 1;
      e.alpha = Math.min(1, A ?? 1);
      st.addEmptyAnimation(1, .4, 0);
    }
    return a;
  };

  return {
    update(dt) {
      st.update(dt);
      st.apply(sk);
      sk.update(dt);
      sk.updateWorldTransform(spine.Physics.update);
      for (const id of ids) {
        const b = sk.findBone(id), r = rest[id];
        const d = wrot(b) - r.r;
        let pb = motion.skel.byId[id].p;                 // nearest ancestor that Spine also has
        while (pb && !rest[pb.id]) pb = pb.p;
        const pd = pb ? wrot(sk.findBone(pb.id)) - rest[pb.id].r : 0;
        let rz = d - pd;
        rz = Math.atan2(Math.sin(rz), Math.cos(rz));
        ext[id].rz = rz;
        if (id === 'body') { ext[id].tx = (b.appliedPose.worldX - r.x) * space.s; ext[id].ty = (b.appliedPose.worldY - r.y) * space.s; }
      }
    },
  };
}
