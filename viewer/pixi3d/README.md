# PixiJS 3D 实验 · 多层怪兽与召唤

`@pixi/3d` 0.1.0 + `pixi.js` 8.23.0（MIT）。WebGPU 优先，WebGL2 兜底。

每张卡一份配置 `cards/pixi3d/<slug>.json`（入库，不含卡面像素）：

| 段 | 用途 | 读它的程序 |
|---|---|---|
| `full` | 扩图画布、提示词、接缝镜像参数 | `pipeline/full_character.py` |
| `planes` | 不属于部件的平面（青眼的翅膀） | `pipeline/pixi3d_layers.py` |
| `eye` | 眼睛发光点：`detect: magenta` 或 `at: [x, y, r]` | `pipeline/pixi3d_layers.py` |
| `rig` | 部件层（多边形、NB3 补图提示、重叠帽） | `pipeline/rig_parts.py` |
| `relight` | 原画里处在阴影中的身体区域，召唤态用 NB3 重画的受光版 | `pipeline/relight.py` |
| `viewer` | 骨骼、平面栈、弹簧、关节限位、行为套件、权重场、评审点位 | `viewer/pixi3d` |

`viewer.motion` 选行为套件：`flyer`（青眼：飞行、扇翅，刚性分段）或 `giant`（巨神兵：从卡中升起、握拳、挥拳、咆哮、展臂）。
有 `viewer.weights` 时用加权网格：顶点按共享权重场混合最多 4 根骨骼，关节平滑弯曲，层与层同位同权，弯曲时不会撕开。

```sh
python3 pipeline/run_all.py <slug>                     # 基础层（取图、拆层、深度、fx、文字剥离、缩略图）
python3 pipeline/depth.py --background <slug>          # 背景深度
python3 pipeline/full_character.py <slug> --variants 2 # NB3 扩成完整角色 → layers/full/（--remerge 只重做合成，--choose k 人工选版本）
python3 pipeline/rig_parts.py <slug>                   # 部件层 + NB3 补被遮挡部分（--dry 不调用，--groups a,b 只重做这些组）
python3 pipeline/relight.py <slug>                     # 可选：阴影区受光版 → layers/relit/（--dry 不调用，--choose k）
python3 pipeline/pixi3d_layers.py <slug>               # 平面、法线、深度 → layers/pixi3d/（有受光版时多一层 torso_lit）
cd viewer/pixi3d && npm ci && npm run build            # dist/ 已提交，改 src/ 后再构建
python3 pipeline/serve.py --port 8798                  # http://127.0.0.1:8798/viewer/pixi3d/#<slug>
```

切卡：`#slug` 或 `?card=slug`（默认青眼）。点击：召唤 / 收回。

参数：`?finish=common|secret` `?seed=n` `?renderer=webgl|webgpu` `?pose=rx,ry` `?spine=1` `?capture=1` `?relit=0`（不显示受光版，对照用）

`?spine=1` 只在本机存在 `viewer/spine/` 运行时与 `cards/jobs/<slug>/spine/` 导出时生效，否则回退自写骨骼。

评审渲染：`node viewer/pixi3d/tools/capture.mjs frames|closeups|sweep|side|perf [--card <slug>]`（需 playwright；特写点位和扫描关节读配置的 `viewer.review`）。

## 爬出帧（`?mode=climb`）

巨神兵"从卡里爬出来"的帧动画：每帧是一张整体画（窗内剩下的身体和越出卡框的部分是同一张），配深度图，在 3D 里按深度推出远近。每帧分身体层和前景层（手臂、拳、肩甲），各一张位移网格。静止时是原卡，点击后淡入重画的第 0 帧再按时间线播放（[帧, 拍数]，12fps），再点重播。

```sh
python3 pipeline/climb_frames.py prep    obelisk-the-tormentor        # 画布、替身卡、原卡首帧
python3 pipeline/climb_frames.py sheet   obelisk-the-tormentor        # NB3：体型设定图（站 + 蹲）
python3 pipeline/climb_frames.py base    obelisk-the-tormentor        # NB3：原卡重画成基准第 0 帧；再 matte 0
python3 pipeline/climb_frames.py gen     obelisk-the-tormentor 1-16   # NB3：每帧从基准第 0 帧出发（设定图 + 上一帧姿势参考）
python3 pipeline/climb_frames.py gen     obelisk-the-tormentor 15 --bridge 14,16   # 补帧：以前一帧为底
python3 pipeline/climb_frames.py matte   obelisk-the-tormentor 0-16
python3 pipeline/climb_frames.py depth   obelisk-the-tormentor 1-8    # NB3：8 帧一张深度拼板
python3 pipeline/climb_frames.py fix     obelisk-the-tormentor        # 按 climb.rescale 把偏大/偏小的帧缩回固定体型
python3 pipeline/climb_frames.py measure obelisk-the-tormentor        # 每帧头宽/肩宽 → review/climb_r2_build.png
python3 pipeline/climb_frames.py export  obelisk-the-tormentor        # 分层、z 场、KTX2（需 basisu）、climb.json、帧表
```

配置在 `cards/pixi3d/<slug>.json` 的 `climb`。贴图默认 KTX2（转码器在 `dist/ktx/`，`npm run build` 复制），`?png=1` 用 PNG。
预览：`http://127.0.0.1:8801/viewer/pixi3d/#obelisk-the-tormentor?mode=climb`。评审：`node viewer/pixi3d/tools/climb_capture.mjs video|stills|perf`。

## 加一张新卡

1. `cards/manifest.json` 加条目，跑基础流水线（上面前两行），检查名条、文字框、属性标记。
2. 写 `cards/pixi3d/<slug>.json` 的 `full`（画布倍数、窗口位置、提示词），跑 `full_character.py`，看 `layers/full/` 的变体，必要时 `--choose`。
3. 在扩图上画部件多边形（`rig.layers`：只把真正前后遮挡的部分拆成层），写每组的补图提示，跑 `rig_parts.py`。
4. 写 `viewer`：骨骼（父骨在前）、平面栈（从后到前）、权重区域与混合半径、弹簧、限位、行为套件；跑 `pixi3d_layers.py`。
5. 用 `capture.mjs sweep --summoned --card <slug>` 做 ±30° 扫描，按结果定 `limb`；再录 `frames` 和 `closeups` 自检。
