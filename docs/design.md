# 设计文档 v3 · 壁纸神殿 + 主题皮肤

换会话接手先读这份。首屏稿在 `design/mock-v3/`（`index.html?skin=ygo|neutral`，素材和截图 gitignore），实现在 `viewer/`。v1/v2（白底科技风、镭射青、Archivo）作废。

标注：「2026-12-10 用户确认」= 用户看过稿子后选定；「待定」= 还没确认。

## 已确认的 7 项（2026-12-10 用户确认，"按建议来"）

| # | 决定 |
| --- | --- |
| 1 | 查看器就是首页；往下一屏是「Forge your own / 做你的卡」（Star / 本地运行 / Skill），没有第三屏 |
| 2 | 标题字体 Cinzel |
| 3 | 中性皮肤重点色冰川青 `#2E6F86`；游戏王皮肤重点色青金石 `#2F56A6`，金只作材质 |
| 4 | 中性皮肤用 NB3 生成的雪山月夜壁纸（VESPERLYNX 场景） |
| 5 | 石纹材质保留，但克制（面板透明度 .4，第二屏再乘 .6） |
| 6 | 游戏王壁纸用每张卡的 `layers/background.png`，比稿子再压暗一档（.5 → .62） |
| 7 | 先只做两套固定皮肤（ygo、neutral）；skill 自动生成皮肤以后再说 |

之前确认、仍然有效：文案极少（只留标题、卡名、数字、操作提示，不写解释句）；公开版只放原创卡，游戏王只在本地出现；首次访问有加载页；不用原生控件；reduced-motion 下静态完整；字体本地子集。

## 参考（2026-12-10 用户确认）

| 参考 | 借哪一块 |
| --- | --- |
| Eve Bouffard 作品集（名画全屏铺底 + 右侧玻璃面板 + 左细竖条） | 整体骨架：场景壁纸铺底、右侧卡册/参数面板、左侧 60px 图标竖条、页签切换 |
| Master Duel 召唤结束帧 | 舞台底部名条：星级、卡名、ATK / DEF |
| 古埃及石刻、象形线描（公共母题，自己描线） | 游戏王皮肤的图标、饰纹、加载页符号 |

## 结构

- 第一屏：全屏场景壁纸（换卡时 1s 交叉淡入）→ 中央闪卡（holo.js 等渲染模块）→ 底部名条 → 右侧面板 → 左侧竖条。
- 右侧面板：页签「卡册 / 主题」。卡册页：缩略图 4 列（空位「+」跳第二屏）、日文名 / 中文名 + 工艺标签、工艺 4×2 色样（真渲染截取）、文字特效、参数滑杆（深度、镭射、轮廓光、背景视差、壁纸压暗）、开关（摆动、动态、检查、翻面、重播；触屏多一个体感）。主题页：主题卡组（Originals / Duel Monsters）+ 皮肤（自动 / 黑曜石 / 玻璃）。底部：复制参数链接（主按钮）/ 回正。
- 左侧竖条：品牌（回顶部）、卡册、工艺、参数、Skill；底部 Star、GitHub。只有图标。
- 390：竖条收进顶栏（品牌、Star、菜单）；面板变成底部抽屉，收起时只有缩略图、工艺、文字特效、两个按钮，横向滑动；菜单或抽屉把手展开全部参数。
- 761–1100：面板收窄到 300，名条竖排。细节待定。
- 第二屏：饰纹 + 标题 + 流水线五节点（AI 节点用重点色）+ 三块石板。

## 主题与皮肤

- 主题 = 一套卡（manifest）。`cards/manifest.json`（Duel Monsters，`skin: "ygo"`，只有本地有 `cards/jobs/` 时出现）；`cards/originals/manifest.json`（Originals，`skin: "neutral"`，公开）。
- 皮肤 = `viewer/skins/<id>.json`，`viewer/skin.js` 写成 CSS 变量，`style.css` 只读变量；`[data-tone=dark|light]` 管明暗两套的结构差异。
- 当前皮肤 = `?skin=` 或主题页签里选的皮肤，否则用主题的 `skin`。

| 组 | 字段 → 变量 | 游戏王（黑曜石） | 中性（玻璃） |
| --- | --- | --- | --- |
| 颜色 | ink / fg / muted / line / line2 | `#13110E` / 骨白 `#EDE5D3` | `#EEF0F2` / `#16181C` |
| | material / materialDim（细线、星级、描边） | 金 `#B39256` | 半透明白 |
| | accent / accentFg / accentSoft（当前项、主按钮） | 青金石 `#2F56A6` | 冰川青 `#2E6F86` |
| | onWall / scrim | 骨白 / 黑曜石 | 白 / 冷白 |
| 字体 | display（stack/weight/italic/case/tracking）、text、cjk、mono | Cinzel 600 大写 .14em；Shippori Mincho B1；Noto Serif SC；JetBrains Mono | Newsreader 500 斜体；Newsreader + 系统无衬线；系统无衬线；JetBrains Mono |
| 材质 | panelBg / panelTexture / panelBlur / panelEdge / rowBg / rowFill / radius | 80% 黑曜石 + 石纹 overlay .4；双刻线；圆角 3/2/2 | 58% 磨砂白，模糊 26px；白色内描边；圆角 14/8/6 |
| 图标 | set / stroke / levelGlyph / ornament | hieroglyph-line 1.35；五臂星；有翼日轮 | geometric-line 1.5；菱形；一条细线 |
| 壁纸 | darken / blur / saturate / vignette | .62 / 2px / .65 / 有 | .06 / 0 / 1 / 无 |
| 动效 | ease / base / summon / control | `cubic-bezier(.22,.7,.18,1)` .8 / 1.2 / .2s | `cubic-bezier(.3,.7,.2,1)` .6 / 1.0 / .18s |
| 加载页 | mark | 有翼日轮描线 | 卡形描线 |

规矩：重点色只用在当前页签、当前缩略图/工艺描边、当前文字特效、主按钮、AI 节点，不铺大面；金不当重点色。

## 字体

- 文件在 `viewer/fonts/`（OFL 子集，入库）。拉丁字体只留 Basic Latin；Shippori Mincho B1（500/700）和 Noto Serif SC（500）按界面文案 + 卡名重新子集，各约 80–95KB，只有黑曜石皮肤会加载。
- 新增卡或界面文案后跑 `python3 viewer/fonts/subset.py <完整字体目录>`（需要 fonttools、brotli）。
- 只 preload Cinzel 600；全部 `font-display: swap`。

## 动效节奏

| 场景 | 时长 | 曲线 |
| --- | --- | --- |
| 卡升起（换卡时整块舞台） | 皮肤 summon（1.2 / 1.0s） | 皮肤 ease |
| 名条滑入（晚 summon − .2s） | 皮肤 base（.8 / .6s） | 同上 |
| 壁纸交叉淡入 | 1s | 同上 |
| 加载页 01→06 后淡出 | 计数 ≤1.05s，等首张卡就绪（最多 4s），淡出 .5s | 同上 |
| 控件 | 皮肤 control（.2 / .18s） | — |
| 卡片闲置摆动 | 2.5s 无输入后开始 | sin |

`prefers-reduced-motion`：不播加载页、升起、名条、淡入；不摆动，怪兽不动，文字特效直接停在终态。

## 调试参数（保持可用）

`?pose=rotX,rotY,depth,flipped&finish=<id>&text=<id>&t=<sec>&intro=<sec>#slug`、`?skel=0`、`?popout=0`、`?seed=`、`?poke=`；新增 `?skin=ygo|neutral`、`?depth=&foil=&glow=&bg=&dim=&tf=&wob=`（复制参数链接会写这些）、`?loader`（强制加载页）。

## 公开版

- 只放原创示例卡 VESPERLYNX。它还没跑拆层流水线，现在以「静态卡面 + 中性皮肤」展示：卡面 PNG、场景、缩略图放 `cards/originals/vesperlynx/`（gitignore）。工艺只是示意色层，文字特效隐藏。拆层完成后改成 `cards/jobs` 结构，走真渲染。（待定：另行派任务）
- 原创卡的图片是否入库、怎么部署：待定。
- 游戏王主题运行时检测 `cards/jobs/index.json`，读不到就不出现。

## 待定

- 768 / 1024 细节。
- skill 生成新皮肤的 6 步流程（`design/mock-v3/NOTES.md`）。
- 游戏王壁纸分辨率（约 1000px 拉满全屏，靠模糊和压暗遮住），是否用 NB3 外扩成 16:9。
