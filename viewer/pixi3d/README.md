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

`?mode=climb`（巨神兵，需配置 `viewer.climb`）：卡片平放，巨神兵从窗口"洞"里爬上来。点击卡片播放，再点从头重播；拖拽转动（平放后只绕竖直轴转，俯仰限 ±12°）。
- 卡片后倒约 76°，镜头俯角 31° → 13°；窗口成为地上的洞（深 `shaft_depth`，远壁贴 `layers/window/background`，两侧壁延续边缘像素，越深越暗）。巨神兵始终在世界里竖直站立，不随卡面倾斜，并绕自己的竖轴朝向镜头。
- 卡面以下的部分只在洞口范围内可见：硬裁剪，边缘约 1.5 px 抗锯齿（`holo.js` windowClip），越深越暗（`clipShade`）。没有半透明淡入。
- 手臂和腿都是身体平面内的两节 IK（`ik.js` `solveInPlane`），目标不在平面上时部件整体平移，不倾斜。目标钉在洞口两侧卡面、落脚点、膝盖上；限位见 `viewer.climb.limits`（只有 `rz`）。
- 手臂要从肩甲下大幅抬起，所以这个模式下躯干层和手臂层各用自己的权重场（`viewer.climb.fields`），躯干层里画着的前臂碎片按区域裁掉（`viewer.climb.erase`），静止画面不变。
- 编排约 10.4 s：卡片后倒、窗内身体沉入黑暗 → 洞里透光扬尘 → 左右手先后拍在洞口两侧 → 双臂撑起，头冠先露 → 肩膀卡在洞口左右挤 → 上身出洞，屈肘蓄力 → 撑跃出洞（脚底高过卡面后才前移，不穿卡）→ 双膝外展深蹲落地，双拳按膝喘息 → 站起 → giant 套件随机待机。
- 窗环：静止时显示印刷原像素（`print_ring`），开始后 0.4 s 内淡出；召唤模式同样适用。
- 评审：`node viewer/pixi3d/tools/climb.mjs frames|ring|joints|perf`，`python3 viewer/pixi3d/tools/climb_ring_check.py <ring 输出目录>`。

## 平面部件的规则（所有卡）

部件是画出来的平面，一旦朝镜头倾斜就露馅。以下规则由引擎保证，行为和配置照常写 `rx` / `ry`：

- **不出平面**（`rig.js` `flatten`）：骨骼只绕平面法线转。`rx`（前倾后仰）、`ry`（转头）改画成平面内的样子：按余弦缩短、最多 10%，浮雕在自身上滑动，前倾下压、后仰上提。
- **朝向**（`facing.js`）：召唤、爬出、收回时视角限 ±15°，角色正对镜头；站定后视角偏 15° 以内角色不动，超出的部分角色自己转回去，途中最多看到 25°。再往外拖只有卡片在转（到 ±50°）。
- **厚度**（`rig.js` `makeVolume`）：每个部件是浮雕网格，深度图加深，中间饱满、向轮廓边缘收薄。`viewer.volume: { bulge, radius, gain }` 可按卡调，`bulge: 0` 关闭。法线仍取原深度图，光照和印刷色调不变。
- 测试：`npm test`（遍历 `cards/pixi3d/*.json`）。评审：`node viewer/pixi3d/tools/angles.mjs views|tone <输出目录> [--card <slug>]`。

参数：`?volume=0`（平板部件，对照用） `?finish=common|secret` `?seed=n` `?renderer=webgl|webgpu` `?pose=rx,ry` `?spine=1` `?capture=1` `?relit=0`（不显示受光版，对照用） `?print=0`（窗环不显示印刷像素，对照用） `?only=torso,arm_l`（只显示这些层，评审用）

`?spine=1` 只在本机存在 `viewer/spine/` 运行时与 `cards/jobs/<slug>/spine/` 导出时生效，否则回退自写骨骼。

评审渲染：`node viewer/pixi3d/tools/capture.mjs frames|closeups|sweep|side|perf [--card <slug>]`（需 playwright；特写点位和扫描关节读配置的 `viewer.review`）。

## 在 v3 主界面里召唤

`viewer/`（v3）打开一张卡时，若它在 `viewer/pixi3d/cards.json` 里、且 `layers/pixi3d/layers.json` 存在，卡名条出现召唤按钮。点它在同一界面叠一层 `pixi3d/?embed=1#<slug>`：巨人有 `viewer.climb` 时走 `mode=climb`，其余飞出。PixiJS 包和纹理只在点击后加载，返回即移除（释放 GPU 上下文）。手机返回手势也能退出。

- `?embed=1`：去掉工具条，背景透明，加载完自动召唤；父页面 `postMessage({hcf:'replay'})` 重播；就绪、出错时向父页面回报 `{hcf:'s3d', state}`。
- 竖屏时视场按宽度放大（`FIT_AR`），卡宽不出屏。
- 新增带 3D 的卡要写进 `cards.json`（`pipeline/tests/test_pixi3d_index.py` 对照 `cards/pixi3d/*.json`）。
- 局域网：`python3 pipeline/serve.py --port 8803 --host 0.0.0.0`。非 localhost 的 http 不是安全上下文，没有 WebGPU，自动用 WebGL2。

## 加一张新卡

1. `cards/manifest.json` 加条目，跑基础流水线（上面前两行），检查名条、文字框、属性标记。
2. 写 `cards/pixi3d/<slug>.json` 的 `full`（画布倍数、窗口位置、提示词），跑 `full_character.py`，看 `layers/full/` 的变体，必要时 `--choose`。
3. 在扩图上画部件多边形（`rig.layers`：只把真正前后遮挡的部分拆成层），写每组的补图提示，跑 `rig_parts.py`。
4. 写 `viewer`：骨骼（父骨在前）、平面栈（从后到前）、权重区域与混合半径、弹簧、限位、行为套件；跑 `pixi3d_layers.py`。
5. 用 `capture.mjs sweep --summoned --card <slug>` 做 ±30° 扫描，按结果定 `limb`；再录 `frames` 和 `closeups` 自检。
