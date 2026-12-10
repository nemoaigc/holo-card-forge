# Holo Card Forge

> 把一张实体卡牌变成可以拿在手里转的 **2.5D 视差闪卡**：怪兽浮在卡面上，背景在卡图窗口里纵深移动，
> 卡框文字保持原版像素，再加上金卡、星光、浮雕、碎钻等稀有度工艺。第一个主题：**游戏王 OCG 初代经典**。

Turn a scanned trading card into an interactive 2.5D holographic web card — AI layer split with Nano Banana 3,
pixel-exact original frame and text, rarity finishes, 3D tilt, gyroscope and a collection gallery.
The whole workflow is packaged as a reusable agent skill so you can build other themes (Pokémon, MTG, tarot, your own art).

![六张卡的效果](docs/hero.jpg)

<sub>卡面截图版权归 © 高橋和希 / スタジオ・ダイス / 集英社 / KONAMI，仅作技术展示；仓库不包含任何卡面扫描或生成图层。</sub>

## 效果

| 动起来的卡（魔法书入场 + 魔法阵旋转 + 呼吸） | 卡面工艺（同一张黑魔导，任意卡可切换） |
|---|---|
| ![动态](docs/living.gif) | ![8 种工艺](docs/finishes.jpg) |

![卡册](docs/gallery.jpg)

- **真 2.5D 分层**：背景是 AI 补全过的完整场景，倾斜时在卡图窗口后方大幅移动；怪兽是透明抠图，按深度做视差，
  被窗口截断的边缘会锚定不动（不会露出切线），深度 > 0 时可以冲出卡图框。
- **原版卡框与文字**：卡名、星级、效果文字、ATK/DEF 直接取自原始扫描，AI 不重画任何一个字。
- **人物会动（不用视频）**：AI 深度图带来的体积视差、呼吸起伏、披风/翅尖飘动、跟随卡片转动的弹簧惯性。
- **背景会动**：魔法阵旋转、星云流动、能量脉动（按卡预设）。
- **文字会浮起**：文字从卡框上剥离成独立图层，悬浮投影、转动时滞后回弹；5 种奇幻"魔法书"入场特效：
  浮起 / 魔法书逐行显形 / 符文燃烧 / 悬浮咒文 / 光芒迸发。
- **8 种稀有度工艺**：普通 / 金字 UR / 秘闪 / 浮雕 Ultimate / 全金 / 星光 Starlight / 幽灵 Ghost / 25 周年碎钻。
- **交互**：CSS 3D 透视 + 金属边、拖拽倾斜、点击翻面（官方 OCG 卡背）、方向键、自动摆动、陀螺仪（HTTPS 下）。
- **调参面板**：深度、轮廓光、镭射强度、背景视差、检查模式（关闭全部特效对比原图）。

## 怎么做的

灵感来自 [@LerSentAI](https://x.com/LerSentAI/status/2130690912007418137) 用 Nano Banana 做的宝可梦 2.5D 视差卡和他开源的
[holo-card](https://github.com/LerSent001/holo-card)（MIT，渲染器思路见 `vendor/holo-card`）。我们针对游戏王做了几处关键改动：

```mermaid
flowchart LR
  A[Yugipedia 高清实物扫描] --> B[prepare<br/>检测卡图窗口内沿]
  B --> C[ui.png<br/>原像素卡框+文字<br/>窗口挖空]
  B --> D[art.png 卡图]
  D -->|NB3 TRANSPARENT| E[monster.png<br/>透明怪兽]
  D -->|NB3 补全| F[background.png<br/>去怪兽的场景]
  E -->|NB3| G[structure.png 轮廓线]
  E -->|NB3| H[depth.png 深度图]
  C --> I[fx_masks<br/>卡名/卡框/文字栏遮罩<br/>文字剥离]
  C & E & F & G & H & I --> V[WebGL 查看器<br/>视差 + 工艺 + 3D]
```

1. **只让 AI 拆必须拆的部分。** 游戏王版式固定，只有中间的卡图窗口交给 AI；卡框和文字从原扫描挖空保留。
   原版方案让 AI 重画文字层，是最大的瑕疵来源。
2. **Nano Banana 3 原生透明输出**（`imageConfig.background: "TRANSPARENT"`），省掉了棋盘格转 alpha 的整套流程。
3. **每张卡 4 次 NB3 调用**（怪兽、背景、轮廓、深度，各约 25–35 秒，2K），请求按哈希缓存，重跑不重复计费。
4. **工艺遮罩全部本地计算**：卡名笔画用"比底板暗得多 + 绝对色度低"识别（排除属性图标），文字栏用羊皮纸色行检测，
   卡框 = 其余区域。着色器据此把金属、光栅、浮雕只加在该加的地方。

完整接口规格见 [`SPEC.md`](SPEC.md)，踩过的坑见 [`lessons-learned.md`](skills/holo-card-forge/references/lessons-learned.md)。

## 快速开始

需要 Python 3（在 3.14 上测试）、Pillow、numpy，以及一个能调用 `gemini-nano-banana-3` 的 Gemini API key。

```sh
git clone https://github.com/nemoaigc/holo-card-forge && cd holo-card-forge
python3 -m pip install -r requirements.txt
cp .env.example .env            # 填入 GEMINI_API_KEY（.env 已在 .gitignore 中）
python3 pipeline/nb3.py models  # 确认能看到 gemini-nano-banana-3

python3 pipeline/run_all.py --dry-run   # 下载扫描 + 预处理 + 预览所有 AI 请求，不花钱
python3 pipeline/run_all.py             # 正式生成（6 张卡约 24 次调用）
python3 pipeline/serve.py               # 打开 http://127.0.0.1:8795/viewer/
```

> ⚠️ 不要在仓库根目录直接 `python -m http.server`：那会把 `.env` 暴露出去。`pipeline/serve.py` 只开放查看器和卡牌产物。

分步执行与人工验收：`fetch.py` → `prepare.py`（看 `review/rect.png`）→ `split.py`（看 `review/black.png` 等）→
`depth.py` → `fx_masks.py`（看 `review/fx.png`）→ `build_index.py`。单测：`python3 -m unittest discover -s pipeline/tests`。

截图调试：`/viewer/?pose=rotX,rotY,depth,flipped&finish=gold#exodia-the-forbidden-one` 会冻结在指定姿态。

## 做其他主题：Agent Skill

整条链路沉淀在 [`skills/holo-card-forge/`](skills/holo-card-forge/SKILL.md)，可以直接给 Claude Code / Codex 等 agent 使用：

```sh
cp -R skills/holo-card-forge ~/.claude/skills/      # Claude Code
cp -R skills/holo-card-forge ~/.codex/skills/       # Codex
```

然后对 agent 说"用 holo-card-forge 把这几张宝可梦卡做成 2.5D 闪卡"。换主题需要改哪些地方，见
[`theme-adaptation.md`](skills/holo-card-forge/references/theme-adaptation.md)。

## 目录

```
cards/manifest.json   卡牌清单（扫描、卡背、稀有度）；扫描与生成物不入库
pipeline/             Python 流水线：fetch / prepare / split / depth / fx_masks / build_index / serve
viewer/               静态 WebGL 查看器 + 卡册（无构建步骤）
skills/               可复用的 agent skill
vendor/holo-card/     上游 holo-card 渲染器快照（MIT）
SPEC.md               流水线与查看器之间的接口规格
```

## 路线图

正在做 / 计划中的功能都在 [Issues](https://github.com/nemoaigc/holo-card-forge/issues) 里：文字浮起与"魔法书"入场特效、
怪兽深度视差与待机动画、部件骨骼动画（扇翅膀、挥法杖）、背景动态、新主题适配……欢迎提 feature。

## 版权声明

本项目代码以 MIT 协议开源。游戏王卡牌图像、名称与卡背的版权属于 © 高橋和希 / スタジオ・ダイス / 集英社 / KONAMI。
仓库不分发任何卡面图像；使用者需自行确认对所处理素材的权利，生成结果请勿商用或公开再分发。
本项目与 Konami、Google 或原作者均无关联。
