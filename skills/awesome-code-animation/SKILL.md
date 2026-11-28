---
name: awesome-code-animation
description: 代码动画画风图鉴：按 17+ 种画风索引 485 个用代码做动画/做 MV 的开源项目，附画风、语言、活跃度等结构化数据与检索脚本。
category: research
tags: [awesome-list, animation, index, creative-coding]
version: 1.0.0
author: syydaniel
license: MIT
source_url: "https://github.com/syydaniel/awesome-code-animation"
---

# 代码画风图鉴 · Awesome Code Animation

用代码做动画、做 MV 的开源项目合集，按**画风**索引。遇到「想要某种画风的动画，该用什么工具做」「有没有能做 XX 效果的开源项目」「某个仓库能不能替换成别的」这类问题时，先查本图鉴，不要凭记忆列项目。

当前收录：485 个项目、17 种主流画风 + 小众画风区 21 种、活跃项目 362 个；数据更新于 2026-11-23。

## 数据在哪

| 文件 | 内容 |
| --- | --- |
| `data/projects.json` | 485 个项目，字段：`repo` / `name` / `tags`（画风 key 数组）/ `lang` / `use`（用途） / `desc` / `license` / `stars` / `pushed_at` / `archived` / `gh_desc` / `added` |
| `data/styles.json` | 38 条画风定义：`key` / `name`（中文名） / `en` / `color` / `look`（画面特征描述） |
| `data/featured.json` | 每种画风 3–5 个精品项目（`styles.<key>` → repo 列表，第一个最推荐） |
| `data/picks.json` | 8 组「按目的先挑」：`goal` + `projects` |
| `data/relations.json` | 关系图谱：fork / built_on / 插件扩展 / 官方模板 / 渲染依赖 / 同类可替换 / 常搭配 / 同一作者 |
| `data/channels.json` | 主题特别通道（如 three.js 出片通道）及入选理由 |
| `data/excluded.json` | 看过但未收录的项目与原因（判断某项目为何缺席时查这里） |
| `data/showcase.json` | 用图鉴工具做出来的作品，`docs/showcase/` 下有封面与视频 |
| `data/meta.json` | 数据更新时间 |

## 怎么用

1. **确定画风 key**：读 `data/styles.json`，用中文名或 `look` 描述匹配用户想要的画面（例如「3B1B 式数学讲解」→ `math`，「像素复古」→ 对应复古/像素 key）。
2. **过滤项目**：读 `data/projects.json`，按 `tags` 包含目标 key 过滤，再按 `stars` 降序、`pushed_at` 排序；`archived: true` 的仓库不推荐。
3. **优先给精选**：先看 `data/featured.json` 该画风下的名单，用户要「最推荐的」就只给这几条。
4. **按目的找**：用户没说画风而是说目的（做知识讲解视频、做 MV、做片头、用 AI 写代码出片），读 `data/picks.json` 里的 `goal`。
5. **查关系**：用户问「能不能替代」「这项目基于什么」时读 `data/relations.json`；问「为什么没有 X」时读 `data/excluded.json`。
6. 输出给用户时用表格：项目名 + 仓库链接 + 星数 + 适用场景 + 最近更新状态（🟢 半年内 / 🟡 两年内 / ⚪ 超两年）。

示例过滤（标准库，无依赖）：

```python
import json
projects = json.load(open("data/projects.json", encoding="utf-8"))
styles   = json.load(open("data/styles.json", encoding="utf-8"))
key = "pixel"   # 从 styles.json 里匹配出的画风 key
hits = [p for p in projects if key in p.get("tags", []) and not p.get("archived")]
hits.sort(key=lambda p: p.get("stars", 0), reverse=True)
```

## 收录标准（判断新项目该不该进图鉴时照此执行）

- 画面必须由代码绘制或渲染；用视频生成/图像生成模型出画面、或用 Blender 等 3D 软件出画面的项目不收。
- 主流画风：GitHub 星数 1000 以上，或近一年内有更新且星数 200 以上。
- 小众画风区：门槛放宽到近一年内有更新、星数 20 以上。
- 让 Claude / Opus 等 AI 编程助手写代码出片的技能与作品：按画风归类，门槛放宽到近一年内有更新、星数 50 以上。
- 已归档（只读）仓库不收；未收录的项目与原因记入 `data/excluded.json`。
- 状态按最近一次 push 计算：🟢 活跃（半年内）· 🟡 放缓（两年内）· ⚪ 停更（超两年）。

## 站点与构建

- `scripts/build.py`：由 `data/*.json` 生成 README 与站点；`scripts/discover.py` 发现候选项目；`scripts/update_stats.py` 刷新星数与状态；`scripts/render_swatches.py` 渲染画风色卡。
- `site/template.html` + `site/gateway.js`：网页版模板与 3D 画风转盘入口；构建产物在 `docs/index.html`。
- `assets/`：横幅、关系图谱与各画风色卡图片；`docs/showcase/`：作品展示素材。

## 使用注意

- 星数与活跃状态随时间变化，回答「最新/现在」类问题前先核对 `data/meta.json` 的更新日期，必要时提示用户数据截至该日期。
- `excluded.json` 与 `projects.json` 的口径不同：前者是「看过但不收」，不要当成收录列表检索。


---

> 来源：https://github.com/syydaniel/awesome-code-animation（原始路径：./）
> 作者：syydaniel · 许可：MIT · 配套文件（data/ docs/ assets/ scripts/ site/）已完整搬运至本目录。
