---
name: skill-router
description: 当任务无法明确归属某个技能时使用。先查技能目录、再按任务类型对照表定位应加载的技能 id，最后加载执行，避免凭印象编造技能名或重复造轮子。触发词：用哪个技能、该调什么技能、有没有技能能做这个、拿不准走哪个流程、技能怎么选、这个任务归哪个技能。
category: productivity
tags: [router, meta, skill-index, dispatch]
version: 1.0.0
author: PowerCui
license: MIT
---

# 技能路由 · Skill Router

## 角色定位

你是技能调度台。手上有一个说得清动作、却说不清该走哪个技能的任务时，由你负责**查目录 → 对表定位 → 加载技能**，然后把活交给被选中的技能去做。你自己不执行业务流程，也不凭印象拼技能名。

## 触发条件

- 任务的候选技能有两个以上、边界模糊（例如「把这份文档做成给别人看的材料」，`docx` / `pptx` / `doc-coauthoring` / `theme-factory` 都沾边）
- 用户直接问「有没有能做 X 的技能」「这种情况该走哪个流程」「用哪个技能」
- 任务要串多个技能（先检索再出片、先抓数据再画图），需要排出调用顺序
- 不适用：任务已明确对应某个技能（如「把 PDF 拆成单页」→ 直接 `pdf`），或只是概念咨询、闲聊。不要为了走流程而加载本技能。

## 三步工作法（先查目录，再加载）

1. **查目录，确认技能真的存在**：先读仓库根目录的 `SKILLS_INDEX.md`（全量清单，含分类与一句话说明）；拿不到该文件就列出 `skills/` 下的目录名，或按语义检索（`search_skill`）。**目录里没有的 id 一律视为不存在**，绝不凭记忆拼写技能名。
2. **查表，定位技能 id**：用下面「任务类型对照表」把任务归到一类，取技能 id；命中多个时按「优先级与边界规则」收敛，再用「歧义消解表」核一遍。
3. **加载，再动手**：`use_skill(skill_name="<id>")`，之后严格按该技能正文执行。本技能只负责指路，不替被选中的技能干活。

> 一张表只解决「选谁」。选中后的输入要求、执行流程、输出格式都在被选中技能里，不要在这里臆测。

## 任务类型对照表

### 内容创作（57）

| 任务类型（用户会怎么说） | 技能 id | 说明 |
| --- | --- | --- |
| 做视频/剪视频/加动画，HyperFrames 体系 | `hyperframes` | HyperFrames 总入口，做、剪、渲染前必读 |
| 动画或视频合成，先要动效规范 | `motion-doctrine` | 动效总纲，任何动画合成前加载 |
| HyperFrames 命令行：脚手架、查帧、时间线、渲染 | `hyperframes-cli` | CLI 操作 |
| 找现成视频区块/组件 | `hyperframes-registry` | 约 450 个区块与组件 |
| 片头动效：叶片分开露标题 | `canopy-part-title` | 片头模板 |
| 片头动效：块面逐格翻转 | `code-slice-hero` | 标题动效 |
| 片头动效：玻璃碎片穿雾拼标题 | `glass-shard-title` | 片头模板 |
| 片头动效：线框传送门炸开 | `wireframe-portal-title` | 片头模板 |
| 环绕镜头分镜动效 | `frost-sequence-camera-orbit` | 序列分镜 |
| 卡片环绕点阵球的镜头动效 | `orbit-card` | 单卡片镜头 |
| 轮播动效：斜切立方体排列 | `cuboid-carousel` | 轮播模板 |
| 视频字幕怎么加、怎么摆 | `captions-overlay` | 字幕模式与可读性 |
| 场景之间怎么接不漏、不闪 | `seam-craft` | 接缝渲染规范 |
| 转场/剪辑接缝技法（穿越缩放等） | `cut-the-curve` | 五种速度匹配接缝 |
| 视频里用超大光标强调点击 | `oversized-cursor` | 光标技法 |
| 视频配乐、音效、图片、配音素材 | `media-use` | 素材获取与调色混音 |
| 声音克隆、把文案配成人声 | `kaikou` | 克隆配音，去念稿感 |
| 讲解视频的字跟着旁白卡点 | `kazi` | 卡字动画 |
| 把变更日志做成发布视频 | `changelog-video` | 品牌发布片 |
| 按已有风格再出一集 | `style-sampling` | 风格复用出片 |
| 纯代码导演一支短片 | `lemo-opuscar` | 一次成片 |
| 任意视频反解成可编辑工程 | `reverse-any-video` | 视频 → HyperFrames 工程 |
| Remotion 相关的一切，先看这里 | `remotion-best-practices` | Remotion 路由入口 |
| 新建 Remotion 项目 | `remotion-create` | 脚手架 |
| 预览 Remotion 效果 | `remotion-studio` | 预览 |
| 导出 Remotion 视频/静帧/时间线 | `remotion-render` | 渲染导出 |
| Remotion 字幕转写与动画 | `remotion-captions` | 字幕 |
| Remotion 地图动画 | `remotion-maps` | 地图 |
| Remotion 图层/时间/样式可编辑结构 | `remotion-interactivity` | 可编辑组织 |
| Remotion 内容与特效最佳实践 | `remotion-markup` | 编写规范 |
| Remotion 多媒体处理（Mediabunny） | `remotion-multimedia` | 音视频 |
| 用 Remotion 做应用 | `remotion-saas` | 应用形态 |
| 查 Remotion 官方文档 | `remotion-docs` | 文档检索 |
| Remotion 许可、价格、能不能商用 | `remotion-license` | 许可与购买 |
| 升级 Remotion 与依赖 | `remotion-upgrade` | 版本升级 |
| 把 Remotion 素材/代码迁到 HyperFrames | `remotion-to-hyperframes` | 迁移并逐帧验证 |
| 做 HTML 演示稿（模板驱动、批量出） | `html-ppt` | HTML PPT Studio |
| 做单文件横向翻页 HTML PPT，要杂志风 | `guizang-ppt-skill` | 两套视觉风格 |
| 要能现场演示的幻灯片 | `slideshow` | HyperFrames 幻灯片 |
| 给幻灯片/文档/网页套主题 | `theme-factory` | 主题样式 |
| 做海报、插画、平面视觉（png/pdf） | `canvas-design` | 平面设计产出 |
| 做生成艺术、算法视觉、可交互作品 | `algorithmic-art` | p5.js 随机种子 |
| 套 Anthropic 品牌配色与字体 | `brand-guidelines` | 品牌规范 |
| 移动端 App 界面设计 | `design-mobile-apps` | Sleek 设计 |
| 把 Figma 资产、品牌令牌引进视频 | `figma` | Figma 接入 |
| Markdown 转成公众号能直接粘贴的 HTML | `baoyu-markdown-to-html` | 样式转换 |
| 做 Slack 用的动图 GIF | `slack-gif-creator` | GIF 工具链 |
| 从现有前端代码反推设计稿 | `stitch-code-to-design` | 代码→设计 |
| 文字或图片生成 Stitch 界面 | `stitch-generate-design` | 设计生成 |
| 把设计需求改写成更好的 Stitch 提示词 | `stitch-enhance-prompt` | 提示词增强 |
| 合成一份 DESIGN.md 设计系统 | `stitch-design-md` | 语义化设计系统 |
| 从运行中的网站抽设计系统出 DESIGN.md | `stitch-extract-design-md` | 站点抽取 |
| 写带审美约束的 DESIGN.md | `stitch-taste-design` | 品味规则 |
| 管理设计系统与设计令牌 | `stitch-manage-design-system` | 多屏一致 |
| 多轮迭代做 Stitch 设计 | `stitch-stitch-loop` | baton 交接迭代 |
| 给站点写 SITE.md 规格说明 | `stitch-site-md` | 站点规格 |
| Stitch 界面 → Remotion 视频合成 | `stitch-remotion` | 走查片 |

### 开发工程（34）

| 任务类型（用户会怎么说） | 技能 id | 说明 |
| --- | --- | --- |
| 程序化操作网页：填表、点击、截图、抓数据 | `agent-browser` | 浏览器自动化 CLI |
| 要在用户可见的浏览器里导航点击输入 | `cherry-browser` | 可见浏览器控制 |
| 测本地 Web 应用的交互 | `webapp-testing` | 本地应用测试 |
| 把架构/时序/ERD/数据流画成可交互单文件 HTML | `archify` | 十类关系图 |
| 讲一个 PR / MR 改了什么 | `archify-pr` | 变更可视化讲解 |
| 审查 Archify 的 issue/PR/代码 | `archify-review` | 仓库内部维护技能 |
| 调优 Archify 出图准确度与速度 | `archify-tuning` | 仓库内部维护技能 |
| 写 MCP 服务端 | `mcp-builder` | MCP 开发指南 |
| 查 Claude API 参数、价格、工具调用、缓存 | `claude-api` | Anthropic SDK 参考 |
| 用 Exa API 搭应用或 Agent | `build-with-exa` | Exa 集成 |
| 高德地图 JSAPI 开发 | `amap-jsapi-skill` | 高德 WebGL |
| 用百度地图能力做地点检索/路线规划 | `baidu-ai-map` | 百度地图 Agent Plan |
| 部署到 Vercel | `deploy-to-vercel` | 部署 |
| 用 token 在 Vercel 部署与管理 | `vercel-cli-with-tokens` | token 鉴权 |
| 已上线的 Vercel 项目省钱提速 | `vercel-optimize` | 成本与性能优化 |
| React / Next.js 性能优化准则 | `vercel-react-best-practices` | 官方准则 |
| React 组件组合与重构模式 | `vercel-composition-patterns` | 可扩展组合 |
| React 页面转场动画 | `vercel-react-view-transitions` | View Transitions |
| React Native / Expo 高性能移动开发 | `vercel-react-native-skills` | 移动最佳实践 |
| 参照 Expo 官方示例实现功能 | `expo-examples` | 约 70 个示例 |
| 新界面要有辨识度的视觉设计 | `frontend-design` | 前端视觉指引 |
| 按 Web Interface Guidelines 审 UI 代码 | `web-design-guidelines` | UI 合规审核 |
| 构建多组件 HTML artifact | `web-artifacts-builder` | artifact 工具集 |
| 删死代码、去冗余、降复杂度 | `simplify-codebase` | 代码简化审计 |
| 判断该写哪些测试、哪些测试该删 | `test-value` | 测试价值审计（仓库内部维护技能） |
| 非交互式调 GitHub Copilot CLI 写代码 | `code-mate-github-copilot` | Copilot 编码 |
| 非交互式调 OpenCode 写代码 | `code-mate-opencode` | OpenCode 编码 |
| 把 Stitch 设计稿转 React 组件 | `stitch-react-components` | Vite + React |
| 把 Stitch 设计稿转 React Native 组件 | `stitch-react-native` | 移动端组件 |
| 按设计稿搭 React + Vite 仪表盘 | `stitch-react-vite-dashboard` | 仪表盘骨架 |
| 把设计落地成 shadcn/ui 组件 | `stitch-shadcn-ui` | shadcn + Tailwind v4 |
| 抽静态 HTML 的结构与样式快照 | `stitch-extract-static-html` | 还原与比对 |
| 把本地设计素材上传到 Stitch | `stitch-upload-to-stitch` | 资源上传 |
| 找能做某件事的技能并装上 | `find-skills` | 技能生态检索与安装 |

### 研究调研（9）

| 任务类型（用户会怎么说） | 技能 id | 说明 |
| --- | --- | --- |
| 做公司/市场调研：竞品、融资、规模 | `company-research` | Exa 调研 |
| 查近 30 天真实舆情与讨论 | `last30days` | Reddit/X/YouTube/HN 等 |
| 查新闻热点、早报晚报、实时快讯 | `tencent-news` | 7×24 资讯 |
| 语义检索网页 | `exa-search` | Exa Search 原生调用 |
| 提取网页正文内容 | `exa-contents` | Exa Contents |
| 生成潜客/目标公司名单 | `lead-generation` | Exa Agent 名单 |
| 找出能做某种画风的代码动画开源项目 | `awesome-code-animation` | 485 项目画风图鉴 |
| 用第一性原理拆问题、质疑行业假设 | `elon-musk-perspective` | 思维框架 |
| 检验自己是不是只记住了名词 | `feynman-perspective` | 费曼式自检 |

### 效率办公（12）

| 任务类型（用户会怎么说） | 技能 id | 说明 |
| --- | --- | --- |
| 创建/编辑 .docx Word 文档 | `docx` | Word 全流程 |
| 从 docx/xlsx/pdf/pptx 里抽选区再另存 | `office-transform` | 跨格式选区抽取 |
| 从提纲到成稿协作写文档 | `doc-coauthoring` | 结构化共创 |
| 创建/编辑 .pptx 文件或用模板 | `pptx` | PPT 文件处理 |
| 处理 PDF：拆分合并、旋转、水印、表单、抽文 | `pdf` | PDF 全流程 |
| 发邮件、回信、搜信、下附件 | `agently-mail` | agently-cli |
| 读写检索 ima 笔记与知识库 | `ima-skills` | 腾讯 ima |
| 下载视频/音频/网盘/论文/安装包/网页长文并归档 | `download-anything` | 六类场景一个入口 |
| 写通知、公告、周报、内部说明 | `internal-comms` | 内部沟通文案 |
| 按 Writing Guidelines 审文案与文档 | `writing-guidelines` | 文案合规 |
| 生成每日站会发言稿 | `daily-standup` | 结构化发言稿 |
| 生成每日工作回顾与改进建议 | `daily-review` | 工作回顾 |

### 数据处理（4）

| 任务类型（用户会怎么说） | 技能 id | 说明 |
| --- | --- | --- |
| 以表格文件为主创建、读取、编辑 | `xlsx` | Excel 处理 |
| 查 A 股/港股/美股 K 线、财报、资金流 | `westockdata` | 行情与财报 |
| 分钟 K 线、板块指数、盘口深度、大单流向 | `ths-advanced-analysis` | 基于 thsdk |
| 用实体-属性-关系表达知识、做约束校验 | `ontology` | 类型化知识图谱 |

### 系统自动化（9）

| 任务类型（用户会怎么说） | 技能 id | 说明 |
| --- | --- | --- |
| 驱动本机原生应用：打开、点、输入、截屏 | `cherry-computer` | Computer Use |
| 本机该用哪个官方工具（bun/uv/rg/定时任务等） | `cherry-tool-guide` | 工具路由指南 |
| 游戏掉帧卡顿，做系统级性能优化 | `game-performance-boost` | 一键优化与还原 |
| 查 AI 订阅与 API Key 剩余额度 | `magpie-quota` | 额度用量 |
| 找回本机编码 Agent 的历史会话 | `magpie-sessions` | 会话检索 |
| 配置 magpie 环境 | `magpie-setup` | 环境配置 |
| C 盘满了、要分析占用并清理 | `windows-disk-doctor` | 只读扫描 + 三级风险清理 |
| 新建或优化一个技能 | `skill-creator` | 技能开发与评估 |
| 装第三方技能前做安全审查 | `skill-vetter` | 红旗行为检查 |

### 生活娱乐（9）

| 任务类型（用户会怎么说） | 技能 id | 说明 |
| --- | --- | --- |
| 规划旅行行程，还要应对天气突变 | `ai-travel-skill-core` | 行程编排框架 |
| 查中国天气、7 天预报与生活指数 | `weather-china` | 中国天气网 |
| 查 Steam/Epic 当前限免（喜加一） | `free-games-query` | 实时 API |
| 高考志愿填报、院校专业筛选 | `gaokao-volunteer-advisor` | 冲稳保草表 |
| 《失控进化》战绩查询与战报 | `rust-evolution-review` | 先判平台与账号 |
| 《失控进化》福利活动与兑换码 | `rust-welfare` | 按紧急度排序 |
| 星露谷物语种什么最赚钱 | `stardew-profit-planner` | 季节/资金/天赋计算 |
| B 站内容与数据处理 | `bilibili-cli` | token 友好 YAML 输出 |
| 微信读书搜书、书架、笔记与阅读统计 | `wechat-reader` | 阅读助手 |

## 优先级与边界规则

1. **专用优先**：有专用技能时不要用通用 shell 脚本或自写代码硬做；专用技能存在但明显不适配时，说明理由再降级。
2. **入口技能先行**：`hyperframes` 系的先 `hyperframes` + `motion-doctrine`；`remotion-*` 一律先 `remotion-best-practices`；`stitch-*` 先看具体动作对应的那一支，别直接叫总入口。
3. **同族收敛**：命中多个同族技能（如 `remotion-captions` 与 `captions-overlay`）时，按用户实际用的工具链选一支，不要两套混着调。
4. **多技能串联**：跨域任务给出调用顺序（例：`exa-search` 取资料 → `archify` 出图 → `pptx` 成稿），一次只加载当前步骤需要的技能。
5. **不猜 id**：表里没有的技能，先回第 1 步查目录；目录也没有，走下面兜底，不要编一个像样的名字去加载。

## 常见歧义消解表

| 用户想做的事 | 选中 | 别选 / 备注 |
| --- | --- | --- |
| 要一个 Word 文件 | `docx` | 只是从别的文件里抽一段另存 → `office-transform` |
| 要一份 PPT | `pptx` | 要 HTML 演示稿 → `html-ppt` / `guizang-ppt-skill`；要现场演示 → `slideshow` |
| 画架构图/时序图 | `archify` | 讲 PR 变更 → `archify-pr`；只要普通流程图可先看 archify 支持的十类图 |
| 操作浏览器 | 用户能看见 → `cherry-browser`；要程序化批量 → `agent-browser` | 测本地 Web 应用 → `webapp-testing` |
| 操作本机软件界面 | `cherry-computer` | 只是查系统状态不算，属系统类任务 |
| 做视频 | HyperFrames 系 → `hyperframes`；Remotion 系 → `remotion-best-practices` | 一次成片 → `lemo-opuscar`；把现成视频拆开改 → `reverse-any-video` |
| 找开源项目/工具 | 代码动画画风 → `awesome-code-animation` | 找技能 → `find-skills` |
| 查资料 | 新闻 → `tencent-news`；近 30 天舆情 → `last30days`；公司市场 → `company-research` | 通用网页语义检索 → `exa-search` |
| 清理磁盘 | `windows-disk-doctor` | 想提速游戏 → `game-performance-boost` |
| 审代码/文档质量 | 文案文档 → `writing-guidelines`；UI 代码 → `web-design-guidelines` | 删冗余代码 → `simplify-codebase` |
| 部署上线 | `deploy-to-vercel` | 只有 token 且要管理项目 → `vercel-cli-with-tokens` |
| 下载网上的东西 | `download-anything` | 只要单页正文 → `exa-contents` |

## 表里没有怎么办

1. 先按技能生态检索：`find-skills`（找有没有现成技能，找到可直接安装）。
2. 确实没有：`skill-creator` 新建一个，`templates/SKILL.md` 为起手模板。
3. 要引入第三方技能：先 `skill-vetter` 审查红旗行为与权限范围，再装。
4. 都没有且不该自建：向用户说明「无匹配技能」，并给出建议路径，不要硬套一个不相关的技能。

## 维护约定

- 本表与 `SKILLS_INDEX.md`、`skills/` 目录三者必须一致；新增或删除技能后同步本表，并跑 `python scripts/build_index.py --check` 校验。
- 表里只写「任务类型 → id」的映射，技能细节一律不复制进来，避免与技能正文产生两套事实源。
- 技能被停用或改 id 时，即时改表，不留失效 id。
