# 游戏王 2.5D 视差闪卡（YGO Holo Cards）— 共享规格

参考：@LerSentAI 的宝可梦 2.5D 视差卡（开源实现 `vendor/holo-card`，MIT，上游提交见 `vendor/holo-card/UPSTREAM_COMMIT`）。
我们**自己实现**，不调用任何第三方成品应用；只调用 Gemini API 的 Nano Banana 3（NB3）图像模型。

## 核心思路（与原作的关键差异）

1. **游戏王版式固定**：只有中间的卡图窗口（art window）需要 AI 拆层。卡框、卡名、星级、属性、效果文字、ATK/DEF
   **直接从原始扫描挖空保留**（`ui.png`），原文字一个像素都不重画。
2. **NB3 原生透明输出**：`generationConfig.imageConfig = { imageSize: "2K", background: "TRANSPARENT" }` 直接得到 RGBA 怪兽层，
   不走原作"棋盘格 → 手抠 alpha"的流程。背景层用不透明模式并补全被怪兽遮挡的区域。
3. **视差卖点 = 怪兽冲出卡图框**：depth > 0 时怪兽层可越过卡图窗口的边框（但不压卡名栏和效果文字栏）。

## 目录约定

```
cards/manifest.json            卡牌清单（入库）
cards/source-hd/<file>.png     Yugipedia 高清日版扫描（不入库，版权素材）
cards/cache/                   NB3 请求缓存（不入库）
cards/jobs/<slug>/             每张卡的产物（不入库）
  source.png                   规范化后的整卡，RGBA，W×H（长边上限 2400，小于则保持原尺寸，不放大）
  art.png                      卡图窗口裁切，RGB，aw×ah（= art_rect 尺寸）
  layers/ui.png                W×H RGBA：source 原像素，art_rect 内 alpha=0（边缘 1px 抗锯齿）
  layers/background.png        aw×ah RGB 不透明：去掉怪兽后补全的场景
  layers/monster.png           aw×ah RGBA：怪兽主体（含武器/披风/尾巴等附属），与 art.png 像素对齐
  layers/structure.png         aw×ah L：黑底白色细轮廓线，仅怪兽结构线（发光用）
  card.json                    元数据（见下）
  calls.jsonl                  每次 NB3 调用日志（无密钥；含请求哈希、耗时、结果、是否缓存命中）
  review/                      调试与验收图（叠加框、合成差异图、黑/白底合成）
cards/jobs/index.json          画廊索引：[{slug, name_ja, name_zh, rarity, attribute, status}]
pipeline/                      Python 流水线（Codex 负责）
viewer/                        静态网页查看器 + 卡册（Cursor 负责）
```

### card.json

```json
{
  "slug": "dark-magician", "name_ja": "...", "name_zh": "...", "rarity": "UR", "attribute": "DARK",
  "width": 1396, "height": 2036,
  "art_rect": [206, 476, 986, 1070],
  "pop_rect": [150, 420, 1096, 1180],
  "layers": { "ui": "layers/ui.png", "background": "layers/background.png", "monster": "layers/monster.png", "structure": "layers/structure.png" },
  "status": "prepared | layered | needs_review | refused | failed",
  "review": { "alignment_mae": 0.0, "notes": [] }
}
```

- `art_rect`：source.png 坐标 [x, y, w, h]，卡图窗口**内沿**（不含斜面边框）。
- `pop_rect`：怪兽允许溢出到的区域（source 坐标）。默认 = art_rect 向左右上各扩展到卡框内边、向下不超过效果文字栏上沿；
  永远不覆盖卡名栏（星级行以上）。

## 流水线（Python 3 + Pillow，仅标准库 urllib 访问网络）

| 脚本 | 作用 |
|---|---|
| `pipeline/fetch.py` | 按 manifest 从 Yugipedia API 下载扫描（UA 标明用途、请求间隔 ≥1s、已存在则跳过） |
| `pipeline/prepare.py [slug…]` | 规范化 → 检测 art_rect（自动 + manifest 覆盖）→ 写 art.png、ui.png、pop_rect、review/rect.png 叠框图 |
| `pipeline/nb3.py` | NB3 客户端：读 `.env` 的 `GEMINI_API_KEY`（**绝不打印/写入任何产物**）；模型名 env `NB3_MODEL`，默认 `gemini-nano-banana-3`；REST `generateContent`；请求级缓存；`--dry-run` 只打印请求摘要 |
| `pipeline/split.py [slug…]` | 生成 background / monster / structure → 还原到 aw×ah → 对齐校验 → 写 layers/ 与 review/ |
| `pipeline/parts.py [slug…]` | 按 `cards/rigs/<slug>.json` 拆出 body + 可动部件（见下文"可动部件"），无 rig 的卡跳过 |
| `pipeline/build_index.py` | 生成 cards/jobs/index.json |
| `pipeline/run_all.py` | 依次执行以上步骤；任何一步失败只影响该卡 |

### NB3 调用规则

- **宽高比**：NB3 只接受固定宽高比。把 art.png 用边缘镜像填充到最接近的支持比例（1:1、3:4、4:3、2:3、3:2、4:5、5:4）再发送，
  记录 padding，结果按同样 padding 裁回并缩放到 aw×ah。
- **调用顺序**：background（不透明）与 monster（TRANSPARENT）并行；structure 以**最终 monster 层**为参考生成。
- **失败处理**：超时/5xx 用相同请求**最多重试 1 次**；4xx 不重试。返回无图或 finishReason 为安全类（SAFETY / IMAGE_SAFETY / PROHIBITED_CONTENT 等）
  → 标记 `refused`、记录原始原因，**不得改写 prompt 绕过**。
- **对齐校验**：monster 叠加到 background 后与 art.png 比较，在 monster alpha>0.5 区域内计算平均绝对误差（0–1），
  超过 0.12 或怪兽外接框偏移 >2% → `needs_review`，不静默修正。
- 缓存键 = sha256(model + prompt + 输入图哈希 + config)。

### Prompts（主控维护，`pipeline/prompts.py`）

- **monster**：Extract only the main monster (with everything physically attached: weapons, staff, cape, wings, tail, flames that
  belong to the body) from this Yu-Gi-Oh! card artwork onto a transparent background. Keep the exact original position, scale, pose,
  colors, line art and print texture. Do not redraw, restyle, recenter or crop. Do not include background scenery, magic circles,
  sky, ground, or any frame. Clear the gaps between limbs.
- **background**：Remove the main monster and everything attached to it from this card artwork, and reconstruct the hidden scenery
  seamlessly in the same painting style (continue patterns, magic circles, sky, swirls). Keep exact framing and all remaining scenery
  pixels unchanged. No monster silhouette, ghost, blur or duplicate. Output a complete opaque image.
- **structure**：From this transparent monster cutout, draw thin white structural contour lines (silhouette and major internal shape
  boundaries: armor plates, wing ribs, hair masses, face outline) on a pure black background, at the identical canvas, position and
  scale. No fills, no texture hatching, no background, no text.
- **depth**：Convert this transparent monster cutout into a grayscale depth map of the creature itself: nearest parts to the viewer
  pure white, farthest parts dark gray, smooth continuous gradients that follow the 3D volume (rounded limbs, chest, head,
  wing membranes, folds of cloth). Everything outside the creature is pure black. Identical canvas, position, scale and
  silhouette. No outlines, no texture, no shading from lighting, no text.
- **bgdepth**：Convert this painted scene into a grayscale depth map: the parts of the scene nearest to the viewer pure white, the
  farthest distance (sky, space, far backdrop) black, with smooth continuous gradients that follow the 3D layout of the
  scene (floors, walls, rings, clouds, planets). Separate foreground objects from what lies behind them with clear depth
  steps. Identical canvas, framing and scale. No outlines, no texture, no lighting, no text.

### 可动部件（`pipeline/parts.py`，每卡 1 次 NB3 调用）

每张卡一份 rig 配置 `cards/rigs/<slug>.json`（入库）：`subject` / `remove` / `reveal` 填进 body 模板；`parts` 最多 4 个，
每个 `{id, region: art UV 多边形, close?, keep_colors?, fill?: "local"|"nb3", part?, exclude?}`；可选 `changed`（颜色差阈值，默认 0.22）。

1. **body**（NB3，TRANSPARENT，透明填充而非镜像填充）：从 monster.png 去掉活动部件并补全被遮挡的身体 → `layers/parts/body_raw.png`。
2. **部件 = 原 monster 有、body 没有的像素**（alpha 变透明或颜色差 > 阈值），限定在 region 内，开运算去掉轮廓碎屑后用测地重建找回细刺/翼骨，
   并带上半透明描边。部件可见像素**就是原扫描像素**，不是 AI 重画。
3. 被遮挡处（爪子挡住的翼膜、手指握住的法杖）：`closing(core, close)` 内、属于怪兽但不属于部件的像素 = holes，用归一化卷积补色
   （`fill: "nb3"` 时改用 part 模板抽取的结果）。渲染时 holes 画在身体**后面**，core 画在身体**前面**，静止时逐像素还原 monster。
4. `layers/parts/body.png` = 原 monster（部件之外）叠在 NB3 补全身体之上；`<id>.png`（RGBA，含 holes）+ `<id>_core.png`（L，前景权重）。
5. 校验：`body_mae` = NB3 body 在部件之外与 monster 的预乘 RGB 差（> 0.12 → `parts.status = needs_review`）；`rest_mae` = 静止姿态重组 vs monster；
   `review/parts.jpg` 依次为 monster / NB3 body / 最终 body / 各部件（洋红 = 被遮挡补色区）/ 重组误差 ×4。
6. card.json 增加 `parts: {status, body, items: [{id, image, core, bbox}], review}`；安全拒绝记 `parts.status = refused`，不改写 prompt。

模板（`{…}` 由 rig 填充，`pipeline/prompts.py` 的 `PART_PROMPTS`）：

- **body**：This is a transparent cutout of {subject}. Remove {remove} completely and reconstruct the parts of {reveal} that they
  were covering, continuing the same colors, line art and shading, so the figure is complete without them. Keep the
  identical canvas, exact original position, scale, pose, colors and line art of everything else. Do not redraw,
  restyle, recenter or crop. Transparent background.
- **part**：From this transparent cutout of {subject}, extract ONLY {part}. Do not include {exclude}. Reconstruct the portions of
  it that are hidden behind other body parts, in the same style. Keep the identical canvas, exact original position,
  scale, pose, colors and line art. Do not redraw, restyle, recenter or crop. Everything else transparent.

### 本地派生图层（无 AI 调用，`pipeline/fx_masks.py`）

| 文件 | 内容 |
|---|---|
| `layers/fx.png` | RGB 遮罩：R = 卡名笔画（排除属性图标），G = 可金属化的卡框，B = 效果文字栏（保持可读） |
| `layers/text.png` | 剥离出的文字墨迹 RGBA（颜色已对底板反预乘，移动后无光晕） |
| `layers/ui_clean.png` | 去掉文字、用归一化卷积补好底板的卡框，供文字浮起/动画使用 |
| `layers/depth.png` | 怪兽深度图（`pipeline/depth.py`，1 次 NB3 调用），用于体积视差与呼吸 |
| `layers/bg_depth.png` | 背景场景深度图（`pipeline/depth.py --background`，1 次 NB3 调用，prompt `bgdepth`），用于窗内远/中/近景视差 |
| `thumb.jpg` | 先去网点再缩小的卡册缩略图（`build_index.py`），避免摩尔纹 |

## 渲染器（viewer/，静态 ES Modules，无构建步骤）

基于 `vendor/holo-card/renderer/renderer.js` 的 WebGL 着色器改写。图层自下而上：

1. **background**：仅在 art_rect 内可见；按 `zoom=1.12` 采样，随视角反向平移（不露边）。
2. **ui**：整卡卡框与文字，相对卡面静止。
3. **monster**：随 `depth × view` 偏移。depth ≤ 0 时裁剪在 art_rect 内；depth > 0 时可溢出到 pop_rect（羽化边缘），盖住卡图框斜面。
4. **contour glow**：structure × monster alpha，HDR bloom，被限制在轮廓覆盖范围内，不溢入背景。
5. **卡面工艺（finish）**：与卡牌解耦、可任意切换，依赖 `fx.png` 遮罩：
   普通 / 金字 UR（烫金卡名 + 卡图彩虹镭射）/ 秘闪 Secret（交叉斜纹光栅）/ 浮雕 Ultimate（卡图与卡框凹凸光照）/
   全金 Premium Gold（拉丝金卡框 + 雕刻卡名 + 金粉）/ 星光 Starlight（整卡平行彩虹光线 + 星芒）/
   幽灵 Ghost（银白全息卡图）/ 25 周年碎钻 Quarter Century（整卡钻石颗粒）。
6. 卡背使用官方 OCG 卡背（Yugipedia `Back-JP.png`），不使用 vendor 的 back.png。

### 动态（`viewer/holo.js` + `viewer/app.js`，"动态"开关可整体关闭）

- **怪兽**：`depth.png` 三次迭代视差（白=近，近处位移大）；以胸口为中心、按深度加权的呼吸；离躯干越远摆动越大的末端飘动；
  阻尼弹簧惯性（`uMonEye`）。被卡图窗口截断的边缘始终锚定。
- **可动部件**（`viewer/rigs.js`）：有 `card.parts` 且 `RIGS[slug]` 有动作预设的卡，monster 纹理换成去掉部件的 body，部件打包成两张图集
  （颜色 + 前景权重）。每个部件绕关节 `pivot` 做旋转（根部 `rot` + 末端滞后 `tip`/`lag`，翅膀会弯而不是像木板一样摆）、沿轴缩放（扑翼透视）、
  位移；被窗口截断的边（`pins`，默认取部件 alpha 触边）附近位移衰减为 0。部件在深度视差/呼吸/弹簧惯性之后采样，因此与它们兼容；
  轮廓辉光跟随部件。纹理单元 < 9 时退化为部件全部画在身体前面。没有部件的卡渲染与之前完全相同。
- **窗口纵深（裸眼 3D，`viewer/window3d.js`，默认开）**：卡图窗口是凹进卡面的一扇窗，场景有真实纵深。
  `layers/bg_depth.png`（NB3 `bgdepth`）作为高度场，从窗口平面沿视线步进 24 步（视差遮挡映射）：近景贴着窗口几乎不动，
  远景错开最多（`far`），近景遮挡远景；远处略暗、去饱和（空气透视）。窗口四周有内壁（`wall`，随倾斜出现在场景滑开的一侧，
  受光面亮、背光面暗）和窗沿投在场景上的阴影。怪兽的柔和投影（模糊 alpha）落在场景中景上；depth > 0 时怪兽探出窗框，
  投影落在卡框上。怪兽体积视差改用平滑后的深度，消除深度台阶处的重影（青眼脖子双线）。窗口截断处锚定不变。
- **背景自动画**（`viewer/bganim.js`）：`BG_PRESETS` 里保留 ring / flow / radial / glow 四种有界动画，但 `BG_ANIM` 默认为空（关闭）——
  用户要的是窗内纵深，不是背景自己动。
- **文字层**：有 `text.png` + `ui_clean.png` 时启用。文字浮在卡面上方（视差 + 投影），用欠阻尼弹簧（`uTextEye`）实现转动时的
  滞后—过冲—回弹；卡名的工艺烫字在文字层上着色，并带暗色衬底保证可读。入场特效（打开、翻回正面、"重播入场"时触发）：
  浮起 / 魔法书（逐行显形，金色燃字后落成墨迹 + 光尘）/ 符文燃烧（噪声溶解 + 余烬）/ 悬浮咒文（持续波动 + 粒子）/
  光芒迸发（体积光柱后转为呼吸微光）。
- **调试参数**：`?pose=rotX,rotY,depth,flipped&finish=<id>&text=<id>&t=<秒>&intro=<秒>#<slug>` 冻结姿态、时间和入场进度
  （固定 `t` 时弹簧直接取目标值），用于逐帧截图与视觉回归。

交互：拖拽旋转、点击翻面（卡背用 vendor 的 back.png）、陀螺仪（"启用体感"按钮，iOS 需用户手势授权，HTTPS）、回正。
侧边调参栏：Depth（-3…+3，默认 +1）、Contour glow（0…3，默认 0.15）、Foil（0…1）、Pop-out（0…1）、Background parallax（0…1）、
"仅图层/关闭特效"检查模式（验收用）。

卡册（`viewer/index.html`）：读 `cards/jobs/index.json`，网格展示 6 张卡的静态缩略（ui+monster+background 合成），点击进入详情。
本地预览：`python3 pipeline/serve.py`（白名单静态服务；不要在仓库根目录起 `http.server`，会暴露 `.env`），打开 `http://127.0.0.1:8795/viewer/`。

## 验收清单（视觉 QA）

- depth −3 / 0 / +3 在同一倾斜角下：无双影、无残留怪兽轮廓、无棋盘格/白边、无文字位移。
- glow=0 与 glow=max 对比：仅轮廓像素变化。
- 怪兽溢出不压卡名与效果文字；卡框文字与原扫描逐像素一致（ui 层未被重采样破坏）。
- 黑底/白底合成 monster.png：边缘无彩色杂边，肢体间隙已清空。
- 手机：陀螺仪、拖拽、翻面、回正（真机验证单独记录）。

## 版权与发布

卡面为 Konami / 高橋和希 版权素材，仅用于个人学习。产物不入库、不公开部署；需要手机预览时只用临时、需授权的 HTTPS 通道。
