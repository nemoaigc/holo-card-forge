# PixiJS 3D 实验 · 青眼白龙多层

`@pixi/3d` 0.1.0 + `pixi.js` 8.23.0（MIT）。WebGPU 优先，WebGL2 兜底。

```sh
python3 pipeline/full_character.py            # NB3 扩成完整角色 → layers/full/（不入库，3 次调用）
python3 pipeline/full_character.py --remerge # 只重做合成（0 次调用）
python3 pipeline/rig_parts.py                # 可绑骨部件：尾/后腿/前臂/下颌底图（NB3 4 次，--dry 不调用）→ layers/rig/（不入库）
python3 pipeline/pixi3d_layers.py            # 分层 → cards/jobs/<slug>/layers/pixi3d/（不入库；有 full/ 就用完整角色）
cd viewer/pixi3d && npm ci && npm run build  # dist/ 已提交，改 src/ 后再构建
python3 pipeline/serve.py --port 8796        # http://127.0.0.1:8796/viewer/pixi3d/
```

点击：召唤出窗口 / 收回。躯干刚性；尾巴（2 段）、后腿（大腿/小腿/脚）、前臂（上臂/前臂）、下颌是带重叠帽的刚性分段，只在卡面内转，角度限在扫描自检不露馅的范围。召唤后随机飞行：悬停、盘旋、俯冲、掠过、滑翔、逼近；叠加甩尾、蹬腿、抓、张嘴咆哮。

参数：`?finish=common|secret` `?seed=n` `?renderer=webgl|webgpu` `?pose=rx,ry` `?spine=1` `?capture=1`

`?spine=1` 只在本机存在 `viewer/spine/` 运行时与 `cards/jobs/<slug>/spine/` 导出时生效，否则回退自写骨骼。

评审渲染：`node viewer/pixi3d/tools/capture.mjs frames|closeups|sweep|side|perf`（需 playwright）。
