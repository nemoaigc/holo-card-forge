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

`?mode=climb`（巨神兵，需配置 `viewer.climb`）：骨骼爬出。点击卡片播放，再点从卡内重播；拖拽转动卡片。
- 根节点按"绕髋前倾 + 平移"关键帧驱动；手臂（上臂-前臂）三维两节 IK，腿（大腿-小腿）矢状面两节 IK，目标钉在窗口下沿、卡面、窗外地面、膝盖上；按 `viewer.climb.limits` 限位，并与 FK 混合。手脚着地时保持姿态（`src/ik.js` `orient`）。
- 遮挡：卡面平面之后的部分只在窗口内可见；越出窗口的部分在卡面之前。卡平面附近、投影落在窗框上的部分按 `viewer.climb.emerge` 的深度淡入，不硬切。
- 窗环（旧 art_rect 与真实窗口之间）：静止时显示印刷原像素（`layers/window/monster.png`，配置 `print_ring`），身体按 art_rect 裁剪；动作开始 0.4 s 内淡出，之后窗内只有背景和正在出来的这一份身体。召唤模式同样适用。
- 结束时根节点正好到 `viewer.giant.out`，交给 giant 套件的随机待机行为。
- 评审：`node viewer/pixi3d/tools/climb.mjs frames|ring|joints|perf`，`python3 viewer/pixi3d/tools/climb_ring_check.py <ring 输出目录>`。

参数：`?finish=common|secret` `?seed=n` `?renderer=webgl|webgpu` `?pose=rx,ry` `?spine=1` `?capture=1` `?relit=0`（不显示受光版，对照用） `?print=0`（窗环不显示印刷像素，对照用）

`?spine=1` 只在本机存在 `viewer/spine/` 运行时与 `cards/jobs/<slug>/spine/` 导出时生效，否则回退自写骨骼。

评审渲染：`node viewer/pixi3d/tools/capture.mjs frames|closeups|sweep|side|perf [--card <slug>]`（需 playwright；特写点位和扫描关节读配置的 `viewer.review`）。

## 加一张新卡

1. `cards/manifest.json` 加条目，跑基础流水线（上面前两行），检查名条、文字框、属性标记。
2. 写 `cards/pixi3d/<slug>.json` 的 `full`（画布倍数、窗口位置、提示词），跑 `full_character.py`，看 `layers/full/` 的变体，必要时 `--choose`。
3. 在扩图上画部件多边形（`rig.layers`：只把真正前后遮挡的部分拆成层），写每组的补图提示，跑 `rig_parts.py`。
4. 写 `viewer`：骨骼（父骨在前）、平面栈（从后到前）、权重区域与混合半径、弹簧、限位、行为套件；跑 `pixi3d_layers.py`。
5. 用 `capture.mjs sweep --summoned --card <slug>` 做 ±30° 扫描，按结果定 `limb`；再录 `frames` 和 `closeups` 自检。
