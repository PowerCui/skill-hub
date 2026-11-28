# Skill Hub · 我的 Agent 技能清单

[![License](https://img.shields.io/github/license/PowerCui/skill-hub?color=blue)](LICENSE)
[![Skills](https://img.shields.io/github/directory-file-count/PowerCui/skill-hub/skills?type=dir&label=skills&color=2ea44f)](SKILLS_INDEX.md)
[![Last Update](https://img.shields.io/github/last-commit/PowerCui/skill-hub?label=last%20update)](https://github.com/PowerCui/skill-hub/commits/master)
[![Stars](https://img.shields.io/github/stars/PowerCui/skill-hub?style=social)](https://github.com/PowerCui/skill-hub/stargazers)

![Agent Skill](https://img.shields.io/badge/agent-skill-6f42c1)
![MCP](https://img.shields.io/badge/MCP-ready-1f6feb)
![中文](https://img.shields.io/badge/lang-%E4%B8%AD%E6%96%87-red)
![轻量](https://img.shields.io/badge/plan-A%20lightweight-lightgrey)

> 一个**轻量级个人 Skill 仓库**：集中存放、索引、订阅和维护各类 Agent Skill。
> 不做注册中心、不跑 CI 评分，只用「文件夹 + 一张索引表」把技能管起来。

---

## 1. 它解决什么

- 技能散落在各种聊天记录、收藏夹、临时目录里，用过就忘 → **统一收进 `skills/`**
- 记不清手头到底有哪些技能、各自干什么 → **一张 `SKILLS_INDEX.md` 全览**
- 看到好的外部技能源，回头找不到了 → **`sources/subscriptions.yaml` 登记订阅台账**
- 想用到某个工具里（如 Marvis），不知道文件该放哪 → **README 里有安装位说明**

---

## 2. 目录结构

```
skill-hub/
├── README.md                    # 本文件：定位、用法、安装方式
├── SKILLS_INDEX.md              # 技能索引表（由脚本自动生成，勿手改）
├── CONTRIBUTING.md              # SKILL.md 规范 + 新增/修改流程
├── LICENSE                      # MIT
├── .gitignore
├── skills/                      # 所有技能本体，一个技能一个文件夹
│   ├── daily-standup/           # 示例技能
│   │   └── SKILL.md
│   └── docx/                    # 带配套资源的技能（完整搬运）
│       ├── SKILL.md             #   技能正文与 frontmatter
│       ├── references/          #   参考资料、规范文档
│       ├── scripts/             #   可执行脚本
│       └── assets/              #   模板、字体、图片等资源
├── templates/
│   └── SKILL.md                 # 新建技能的模板
├── scripts/
│   └── build_index.py           # 扫描 skills/ → 重新生成 SKILLS_INDEX.md
└── sources/
    └── subscriptions.yaml       # 外部技能源订阅台账
```

### 2.1 按分类浏览

不想翻目录树时，按用途直接定位。完整名单与元数据见 [SKILLS_INDEX.md](SKILLS_INDEX.md)。

| 分类 | 数量 | 代表场景 |
| --- | --- | --- |
| 内容创作 | 57 | 视频动效与剪辑（HyperFrames / Remotion / Remotion Skills）、PPT、设计视觉、配音与 Stitch 设计流程 |
| 开发工程 | 34 | 前端与 React 规范、Vercel 部署、MCP 与 API 接入、浏览器自动化、架构图与代码简化 |
| 效率办公 | 13 | 技能路由、每日回顾与站会、Office/PDF 处理、邮件与文档写作 |
| 系统自动化 | 9 | 游戏性能优化、Windows 磁盘清理、技能创作与安全审查、magpie 运维 |
| 生活服务 | 9 | 旅行规划、游戏福利与战绩、天气、志愿填报、微信读书、B 站 |
| 研究调研 | 9 | 跨平台舆情、公司市场调研、Exa 检索、新闻资讯、思维框架视角、代码动画图鉴 |
| 数据处理 | 4 | 行情数据、图谱与进阶分析、表格处理 |
| **合计** | **135** | — |

#### 拿不准用哪个技能时：`skill-router`

技能一多，「这个活该走哪个技能」本身就成了问题。自建的 [skill-router](skills/skill-router/SKILL.md) 就是这一层的调度台：`description` 明确写「当任务无法明确归属某个技能时使用」，正文是一张覆盖全部技能（当前 135 个）的**任务类型 → 技能 id** 对照表，另附优先级与边界规则、常见歧义消解表、无匹配时的兜底路径。

流程只有三步：**先查 `SKILLS_INDEX.md` 确认技能真实存在 → 查表定位 id → `use_skill` 加载，之后交给被选中的技能执行**。表里没有的，不硬套，转 `find-skills` 检索或 `skill-creator` 自建；装第三方技能前先过 `skill-vetter`。加了这个技能后，Agent 遇到边界模糊的任务会先读表，而不是凭印象拼技能名。

#### 核心技能（自建 / 精选，27）

| 分类 | 技能 |
| --- | --- |
| 生活服务 | [ai-travel-skill-core](skills/ai-travel-skill-core/SKILL.md) 旅行规划 ｜ [free-games-query](skills/free-games-query/SKILL.md) 免费游戏 ｜ [gaokao-volunteer-advisor](skills/gaokao-volunteer-advisor/SKILL.md) 高考志愿 ｜ [rust-evolution-review](skills/rust-evolution-review/SKILL.md) 失控进化战绩 ｜ [rust-welfare](skills/rust-welfare/SKILL.md) 失控进化福利 ｜ [stardew-profit-planner](skills/stardew-profit-planner/SKILL.md) 星露谷收益 ｜ [weather-china](skills/weather-china/SKILL.md) 国内天气 ｜ [wechat-reader](skills/wechat-reader/SKILL.md) 微信读书 |
| 研究调研 | [elon-musk-perspective](skills/elon-musk-perspective/SKILL.md) 马斯克视角 ｜ [feynman-perspective](skills/feynman-perspective/SKILL.md) 费曼视角 ｜ [last30days](skills/last30days/SKILL.md) 近 30 天调研 ｜ [tencent-news](skills/tencent-news/SKILL.md) 腾讯新闻 |
| 效率办公 | [skill-router](skills/skill-router/SKILL.md) 技能路由 ｜ [daily-review](skills/daily-review/SKILL.md) 每日回顾 ｜ [daily-standup](skills/daily-standup/SKILL.md) 每日站会 ｜ [download-anything](skills/download-anything/SKILL.md) 通用下载 |
| 开发工程 | [amap-jsapi-skill](skills/amap-jsapi-skill/SKILL.md) 高德地图 JSAPI ｜ [baidu-ai-map](skills/baidu-ai-map/SKILL.md) 百度地图 ｜ [find-skills](skills/find-skills/SKILL.md) 技能检索 |
| 数据处理 | [ontology](skills/ontology/SKILL.md) 本体与知识结构 ｜ [ths-advanced-analysis](skills/ths-advanced-analysis/SKILL.md) 同花顺进阶分析 ｜ [westockdata](skills/westockdata/SKILL.md) 行情数据 |
| 内容创作 | [baoyu-markdown-to-html](skills/baoyu-markdown-to-html/SKILL.md) Markdown 转 HTML ｜ [guizang-ppt-skill](skills/guizang-ppt-skill/SKILL.md) 翻页 PPT ｜ [html-ppt](skills/html-ppt/SKILL.md) HTML 演示文稿 |
| 系统自动化 | [game-performance-boost](skills/game-performance-boost/SKILL.md) 游戏性能优化 ｜ [skill-vetter](skills/skill-vetter/SKILL.md) 技能安全审查 |

#### magpie 技能库收编（83）

从本机 `~/.config/magpie/library/skills` 整库收编，正文保留英文原文，元信息统一补齐 `category` / `tags` / `version` / `author`。主题分布：

- **HyperFrames 视频制作**：`hyperframes` 系列（核心、CLI、组件库、动效总纲、接缝与字幕规范）、`motion-doctrine`、`media-use`、各类片头/轮播/标题动效、`reverse-any-video`、`style-sampling`、`slideshow`
- **Remotion 视频制作**：`remotion-*` 全系列（最佳实践路由、字幕、渲染、地图、交互、SaaS、迁移到 HyperFrames 等）
- **Vercel 与前端工程**：`vercel-*` 6 个、`frontend-design`、`web-artifacts-builder`、`web-design-guidelines`、`webapp-testing`
- **文档与知识**：`docx`、`pdf`、`pptx`、`xlsx`、`office-transform`、`ima-skills`、`doc-coauthoring`、`writing-guidelines`、`internal-comms`
- **检索与调研**：`exa-search`、`exa-contents`、`build-with-exa`、`company-research`、`lead-generation`
- **Agent 与自动化**：`agent-browser`、`cherry-browser`、`cherry-computer`、`cherry-tool-guide`、`claude-api`、`mcp-builder`、`code-mate-*`、`skill-creator`
- **magpie 运维**：`magpie-quota`、`magpie-sessions`、`magpie-setup`
- **其他**：`windows-disk-doctor`、`bilibili-cli`、`agently-mail`、`algorithmic-art`、`canvas-design`、`brand-guidelines`、`theme-factory`、`slack-gif-creator`、`figma`、`design-mobile-apps`、`expo-examples`

未收录：`find-skills`（仓库已有自建版本）、`registry-pinned-command` 与 `template-skill`（原为空壳/模板占位）。

#### 外部开源技能收编（25，2026-11-29）

按「SKILL.md 规范化 + 配套文件完整搬运」规则收编的公开仓库技能，来源见 `sources/subscriptions.yaml`。

- **开口 Kaikou**（[syydaniel/kaikou](https://github.com/syydaniel/kaikou)，MIT，1 个）：`kaikou` —— 声音克隆配音流程，解决克隆音色一开口就像念稿的问题
- **卡字 Kazi**（[syydaniel/kazi](https://github.com/syydaniel/kazi)，MIT，1 个）：`kazi` —— 讲解视频旁白与画面卡点对齐的卡字动画
- **代码画风图鉴**（[syydaniel/awesome-code-animation](https://github.com/syydaniel/awesome-code-animation)，MIT，1 个）：`awesome-code-animation` —— 按画风索引 485 个代码动画开源项目；数据与展示素材不随仓库分发，技能内以原仓库直链按需获取
- **Stitch Skills**（[google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)，Apache-2.0，16 个）：`stitch-*` —— 设计 / 构建 / 工具三包，覆盖 react-components、react-native、react-vite-dashboard、remotion、shadcn-ui、code-to-design、extract-design-md、extract-static-html、generate-design、manage-design-system、upload-to-stitch、design-md、enhance-prompt、site-md、stitch-loop、taste-design。注：需先配好 Stitch MCP；原仓库标注「非谷歌官方支持产品」，按第三方开源项目看待
- **Archify**（[tt-a1i/archify](https://github.com/tt-a1i/archify)，MIT，6 个）：`archify`（十类关系图 → 可交互单文件 HTML）、`archify-pr`（PR/MR 可视化讲解），以及仓库内部维护技能 `archify-review`、`archify-tuning`、`simplify-codebase`、`test-value`


---

## 3. 日常操作

### 3.1 新增一个技能

```bash
mkdir -p skills/<your-skill-name>
cp templates/SKILL.md skills/<your-skill-name>/SKILL.md
# 编辑 skills/<your-skill-name>/SKILL.md
python scripts/build_index.py
```

要求：
- 文件夹名用 **kebab-case**，与 frontmatter 的 `name` 保持一致
- `description` 必须写清「做什么 + 什么时候该用」，这是触发匹配的唯一依据
- **配套文件必须完整搬运**：技能若带 `references/`、`scripts/`、`assets/`、`examples/` 等目录，需连同目录结构一起复制，否则 SKILL.md 里指向这些路径的说明会失效、脚本也跑不起来
- 从外部技能库收编时，只规范化 `SKILL.md` 的 frontmatter，其余配套文件原样保留

### 3.2 重新生成索引

```bash
python scripts/build_index.py
```

脚本无第三方依赖（纯标准库），会扫描 `skills/*/SKILL.md`，解析 frontmatter，按分类输出表格并回写 `SKILLS_INDEX.md`。

### 3.3 安装到 Marvis 使用

把技能文件夹整体复制到 Marvis 的自定义技能目录：

```
%APPDATA%\Tencent\Marvis\User\<openid>\skills\custom\<skill-name>\
```

例如：

```powershell
$dst = "$env:APPDATA\Tencent\Marvis\User\<openid>\skills\custom"
Copy-Item -Recurse -Force ".\skills\daily-standup" $dst
```

复制完成后，在对话里触发一次技能市场刷新即可生效。

### 3.4 维护外部订阅源

看上好技能源（别人的 skills 仓库、技能索引站），在 `sources/subscriptions.yaml` 里登记一条：名称、地址、类型、关注点。**只做台账，不自动同步**——需要用时再单独拉取、改写、收编进 `skills/`。

---

## 4. 设计边界（方案 A 的取舍）

| 做 | 不做 |
| --- | --- |
| 本地文件夹直接管理技能 | 不做在线注册中心 |
| 脚本一键生成索引 | 不跑 CI 定时爬取、评分、安全扫描 |
| 人工筛选后收编 | 不自动镜像第三方仓库 |
| 单仓库、单分支、直接提交 | 不做权限体系与多人审阅流 |

规模建议：10~50 个技能时这套结构最舒服；当前 135 个，索引表已明显变长，再扩容前建议先升级到方案 B（自动化元数据抽取 + 质量评分 + 安全分级）。

---

## 5. 后续可升级方向

- [ ] `scripts/build_index.py` 增加 `--check` 模式：校验 frontmatter 必填字段与命名一致性
- [ ] 增加 `scripts/sync_source.py`：从 `subscriptions.yaml` 拉取指定源到 `vendor/` 暂存区供人工挑选
- [ ] 索引增加「最近使用」列，按实际使用频次淘汰僵尸技能
- [ ] 增加 `docs/tag-taxonomy.md` 统一标签词表，避免同义标签泛滥

---

## License

MIT
