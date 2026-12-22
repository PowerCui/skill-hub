# 技能索引

> 本文件由 `scripts/build_index.py` 自动生成，**请勿手工编辑**。
> 最后更新：2026-12-23 ｜ 共 139 个技能

## 分类统计

| 分类 | 数量 |
| --- | --- |
| 效率办公（`productivity`） | 14 |
| 开发工程（`dev`） | 34 |
| 数据处理（`data`） | 4 |
| 内容创作（`content`） | 60 |
| 研究调研（`research`） | 9 |
| 系统自动化（`system`） | 9 |
| 生活服务（`life`） | 9 |
| **合计** | **139** |

## 全部技能

| 技能 | 说明 | 分类 | 标签 | 版本 | 更新 |
| --- | --- | --- | --- | --- | --- |
| [agently-mail](skills/agently-mail/SKILL.md) | 通过 agently-cli 操作邮件：发送、回复、转发、搜索、读信、下载附件与收件箱管理。 | 效率办公 | email、cli、inbox | 1.0.13 | 2026-11-29 |
| [daily-review](skills/daily-review/SKILL.md) | 每日工作回顾：读入昨日结构化工作数据（对话、工具使用、Token 消耗），生成回顾与改进建议。 | 效率办公 | review、report、daily | 1.0.0 | 2026-11-29 |
| [daily-standup](skills/daily-standup/SKILL.md) | 根据昨日进展、今日计划与阻塞项，生成一份结构化、可直接粘贴发送的每日站会发言稿。当用户说「写站会」「站会发言稿」「daily standup」「今天站会说什么」时使用。 | 效率办公 | standup、站会、日报、协作 | 1.0.0 | 2026-11-29 |
| [doc-coauthoring](skills/doc-coauthoring/SKILL.md) | 结构化文档共创流程：从提纲到成稿的分步协作。 | 效率办公 | document、writing、workflow | 1.0.0 | 2026-11-29 |
| [docx](skills/docx/SKILL.md) | Word 文档的创建、读取、编辑与各类格式处理。 | 效率办公 | word、document、office | 1.0.0 | 2026-11-29 |
| [download-anything](skills/download-anything/SKILL.md) | 全能下载与结构化归档：视频图文、播客音频、网盘文件、论文电子书、应用安装包、网页长文六类场景一个入口，自动落盘字幕封面引用等配套文件。 | 效率办公 | download、archive、media、obsidian | 1.0.0 | 2026-11-29 |
| [editor](skills/editor/SKILL.md) | 对中文文章执行字词标点、表达建议与事实存疑三层校对，保留个人文风并推送内联红绿修订与存疑标记至 Planners-note 审阅。用于校对中文成稿、核查疑似事实错误或承接校稿查证回流。 | 效率办公 | proofreading、editing、chinese-writing、inline-revision、review-workbench | 0.2.0 | 2026-12-23 |
| [ima-skills](skills/ima-skills/SKILL.md) | 腾讯 ima 笔记与知识库管理：读取、写入与检索。 | 效率办公 | ima、notes、knowledge-base | 1.1.9 | 2026-11-29 |
| [internal-comms](skills/internal-comms/SKILL.md) | 各类内部沟通文案写作资源：通知、公告、周报与说明。 | 效率办公 | writing、comms、workplace | 1.0.0 | 2026-11-29 |
| [office-transform](skills/office-transform/SKILL.md) | 从 xlsx/docx/pdf/pptx 中抽取或编辑选区，输出为新文件。 | 效率办公 | office、convert、pdf | 1.0.0 | 2026-11-29 |
| [pdf](skills/pdf/SKILL.md) | PDF 全流程处理：读取、拆分合并、旋转、水印、表单填写与文本抽取。 | 效率办公 | pdf、document、office | 1.0.0 | 2026-11-29 |
| [pptx](skills/pptx/SKILL.md) | 涉及 .pptx / .potx 文件时的创建、编辑与模板处理。 | 效率办公 | ppt、slides、office | 1.0.0 | 2026-11-29 |
| [skill-router](skills/skill-router/SKILL.md) | 当任务无法明确归属某个技能时使用。先查技能目录、再按任务类型对照表定位应加载的技能 id，最后加载执行，避免凭印象编造技能名或重复造轮子。触发词：用哪个技能、该调什么技能、有没有技能能做这个、拿不准走哪个流程、技能怎么选、这个任务归哪个技能。 | 效率办公 | router、meta、skill-index、dispatch | 1.0.0 | 2026-11-29 |
| [writing-guidelines](skills/writing-guidelines/SKILL.md) | 按 Writing Guidelines 审核文档与文案。 | 效率办公 | writing、review、prose | 1.0.0 | 2026-11-29 |
| [agent-browser](skills/agent-browser/SKILL.md) | 浏览器自动化 CLI：打开网页、填表、点击、截图、抓数据、测试 Web 应用，适合需要程序化操作网页的任务。 | 开发工程 | browser、automation、cli | 1.0.0 | 2026-11-29 |
| [amap-jsapi-skill](skills/amap-jsapi-skill/SKILL.md) | 高德地图 JSAPI v2.0（WebGL）开发指导：地图生命周期、安全密钥配置、3D 视图、覆盖物与 LBS 服务集成。 | 开发工程 | map、amap、jsapi、frontend | 1.1.0 | 2026-11-29 |
| [archify](skills/archify/SKILL.md) | Use when visualizing requirements, Mermaid or code as architecture, workflow, sequence, data-flow, lifecycle/state, ERD, class, tree, timeline or waterfall diagrams. Show a complete behavior on canvas with distinct roles, the key guard or failure and the outcome. Use role sublabels and verified cards where helpful. Standalone HTML with image/SVG/WebM export and guided video. Code Analysis maps repos with repository evidence. Not for dashboards. By default, briefly offer Explainers. Generate only on request (做成一页, 用页面讲). [archify explainer: on-demand] [archify explainer: proactive]. | 开发工程 | diagram、architecture、html、visualization | 3.4.0 | 2026-12-23 |
| [archify-pr](skills/archify-pr/SKILL.md) | Explain git branch changes, diffs, GitHub pull requests and GitLab merge requests with architecture, workflow, sequence, ERD or lifecycle diagrams. Offer optional diagrams for material architecture, flow, schema or async-state changes. Build and attach Camo-safe dual-theme story or static diagrams when the user agrees or asks. Requires the core archify Skill. | 开发工程 | diagram、pull-request、code-review、git | 0.1.0 | 2026-12-23 |
| [archify-review](skills/archify-review/SKILL.md) | Review Archify issues, PRs, or code through value, cost, and impact to support evidence-based maintenance decisions. Use for issue triage, change reviews, and code quality assessments. | 开发工程 | review、triage、maintenance、archify | 0.1.0 | 2026-12-23 |
| [archify-tuning](skills/archify-tuning/SKILL.md) | Improve Archify diagram accuracy, visual quality and complete authoring speed with fewer repairs. Use for generation experiments or evaluating changes to layout, routing, diagnostics, authoring instructions and acceptance rules against actual diagrams and agent traces. | 开发工程 | evaluation、trace、diagram-quality、archify | 0.1.0 | 2026-12-23 |
| [baidu-ai-map](skills/baidu-ai-map/SKILL.md) | 百度地图 Agent Plan：无需自建开发者应用，直接调用 AI 地点检索、路线规划等地图能力。 | 开发工程 | map、baidu、agent、lbs | 1.0.0 | 2026-11-29 |
| [build-with-exa](skills/build-with-exa/SKILL.md) | 用 Exa API 搭建应用与 Agent：搜索、内容提取、线索生成等能力集成。 | 开发工程 | exa、api、agent | 1.0.0 | 2026-11-29 |
| [cherry-browser](skills/cherry-browser/SKILL.md) | 控制用户可见的 Agent 浏览器：导航、点击、输入、滚动与截图。 | 开发工程 | browser、automation、agent | 2.0.0 | 2026-11-29 |
| [claude-api](skills/claude-api/SKILL.md) | Claude API / Anthropic SDK 参考：模型 ID、价格、参数、流式、工具调用、MCP、缓存、Token 计数与模型迁移。 | 开发工程 | llm、api、anthropic | 1.0.0 | 2026-11-29 |
| [code-mate-github-copilot](skills/code-mate-github-copilot/SKILL.md) | 非交互式调用 GitHub Copilot CLI 完成编码任务。 | 开发工程 | coding、copilot、cli | 1.0.0 | 2026-11-29 |
| [code-mate-opencode](skills/code-mate-opencode/SKILL.md) | 非交互式调用 OpenCode 完成编码任务。 | 开发工程 | coding、opencode、cli | 1.0.0 | 2026-11-29 |
| [deploy-to-vercel](skills/deploy-to-vercel/SKILL.md) | 把应用与网站部署到 Vercel。 | 开发工程 | deploy、vercel、devops | 1.0.0 | 2026-11-29 |
| [expo-examples](skills/expo-examples/SKILL.md) | Expo 官方约 70 个示例项目参考，可直接参照实现。 | 开发工程 | expo、react-native、examples | 1.0.0 | 2026-11-29 |
| [find-skills](skills/find-skills/SKILL.md) | 技能发现与安装：当用户问「有没有能做 X 的技能」时，在技能生态里检索并安装合适的技能。 | 开发工程 | skills、discovery、install | 1.0.0 | 2026-11-29 |
| [frontend-design](skills/frontend-design/SKILL.md) | 新界面前端视觉设计指引：做出有辨识度、不套模板的设计。 | 开发工程 | frontend、design、ui | 1.0.0 | 2026-11-29 |
| [mcp-builder](skills/mcp-builder/SKILL.md) | 编写高质量 MCP（Model Context Protocol）服务端的指南。 | 开发工程 | mcp、server、protocol | 1.0.0 | 2026-11-29 |
| [simplify-codebase](skills/simplify-codebase/SKILL.md) | Simplification audit or authorized codebase simplification whose stated objective is to remove accidental complexity. Use for evidence-backed deletion or consolidation of dead code, duplicate state, redundant APIs or layers, ownerless abstractions, obsolete compatibility or design records, and over-engineering in any language; also use for 代码简化 or 熵回收. Do not use for general code review, onboarding, style-only refactoring, or performance tuning. | 开发工程 | refactoring、dead-code、complexity、audit | 0.1.0 | 2026-12-23 |
| [stitch-extract-static-html](skills/stitch-extract-static-html/SKILL.md) | Extract self-contained static HTML from a built web application or React components by inlining CSS and images. Use this skill whenever you need to capture a specific UI state, share a static version of a page, or prepare assets for Stitch upload, even if the user just asks to 'save the HTML' or 'mock the view'. | 开发工程 | stitch、html、snapshot、css | 1.0.0 | 2026-12-23 |
| [stitch-react-components](skills/stitch-react-components/SKILL.md) | Converts Stitch designs into modular Vite and React components, or syncs/updates existing React components to align with the latest Stitch designs, using system-level networking and AST-based validation. | 开发工程 | stitch、react、vite、frontend | 1.0.0 | 2026-12-23 |
| [stitch-react-native](skills/stitch-react-native/SKILL.md) | Convert Stitch HTML designs to React Native components, or syncs/updates existing native components to align with the latest Stitch designs, using StyleSheet. | 开发工程 | stitch、react-native、mobile、frontend | 1.0.0 | 2026-12-23 |
| [stitch-react-vite-dashboard](skills/stitch-react-vite-dashboard/SKILL.md) | Convert Stitch designs into production React + Vite dashboards with TanStack Query, accessible tokens from DESIGN.md, and Web3-ready patterns (ethers/viem). | 开发工程 | stitch、react、dashboard、vite | 1.0.0 | 2026-12-23 |
| [stitch-shadcn-ui](skills/stitch-shadcn-ui/SKILL.md) | Expert guidance for integrating and building applications with shadcn/ui components, including component discovery, installation, customization, and best practices. | 开发工程 | stitch、shadcn-ui、tailwind、frontend | 1.0.0 | 2026-12-23 |
| [stitch-upload-to-stitch](skills/stitch-upload-to-stitch/SKILL.md) | Upload local assets (images, mockups, extracted HTML, design markdown) to a Stitch project. ALWAYS use this skill when you need to upload visual assets, HTML pages, or design docs to Stitch, particularly when direct MCP tool calls fail or truncate due to base64 token limits. | 开发工程 | stitch、upload、assets、mcp | 1.0.0 | 2026-12-23 |
| [test-value](skills/test-value/SKILL.md) | Improve test value and feedback cost when auditing slow, flaky, redundant or brittle tests; choosing tests during implementation; or reviewing test changes before a commit or PR. Keep ordinary implementation and pre-commit use scoped to the affected behavior, not a repository-wide audit. | 开发工程 | testing、flaky-tests、audit、feedback-cost | 0.1.0 | 2026-12-23 |
| [vercel-cli-with-tokens](skills/vercel-cli-with-tokens/SKILL.md) | 用 token 鉴权在 Vercel 上部署与管理项目。 | 开发工程 | vercel、cli、deploy | 1.0.0 | 2026-11-29 |
| [vercel-composition-patterns](skills/vercel-composition-patterns/SKILL.md) | 可扩展的 React 组合模式，用于重构组件。 | 开发工程 | react、patterns、refactor | 1.0.0 | 2026-11-29 |
| [vercel-optimize](skills/vercel-optimize/SKILL.md) | 已部署 Vercel 项目的成本与性能优化。 | 开发工程 | vercel、performance、cost | 1.0.0 | 2026-11-29 |
| [vercel-react-best-practices](skills/vercel-react-best-practices/SKILL.md) | Vercel 工程团队的 React / Next.js 性能优化准则。 | 开发工程 | react、nextjs、performance | 1.0.0 | 2026-11-29 |
| [vercel-react-native-skills](skills/vercel-react-native-skills/SKILL.md) | React Native 与 Expo 高性能移动开发最佳实践。 | 开发工程 | react-native、expo、mobile | 1.0.0 | 2026-11-29 |
| [vercel-react-view-transitions](skills/vercel-react-view-transitions/SKILL.md) | 用 React View Transitions 实现顺滑、原生的动画过渡。 | 开发工程 | react、animation、transitions | 1.0.0 | 2026-11-29 |
| [web-artifacts-builder](skills/web-artifacts-builder/SKILL.md) | 构建多组件 claude.ai HTML artifact 的工具集。 | 开发工程 | html、artifact、claude | 1.0.0 | 2026-11-29 |
| [web-design-guidelines](skills/web-design-guidelines/SKILL.md) | 按 Web Interface Guidelines 审核 UI 代码合规性。 | 开发工程 | ui、review、guidelines | 1.0.0 | 2026-11-29 |
| [webapp-testing](skills/webapp-testing/SKILL.md) | 用工具链交互并测试本地 Web 应用。 | 开发工程 | testing、webapp、automation | 1.0.0 | 2026-11-29 |
| [ontology](skills/ontology/SKILL.md) | 类型化知识图谱：用实体-属性-关系的结构表达知识，支持约束校验与多步规划。 | 数据处理 | knowledge-graph、memory、structure | 1.0.0 | 2026-11-29 |
| [ths-advanced-analysis](skills/ths-advanced-analysis/SKILL.md) | 基于 thsdk 的高级股票分析：分钟 K 线、板块指数行情、多股对比、盘口深度与大单流向。 | 数据处理 | stock、kline、finance、analysis | 1.0.0 | 2026-11-29 |
| [westockdata](skills/westockdata/SKILL.md) | A 股/港股/美股数据查询：K 线、三大财务报表、资金流向、技术指标、ETF 与市场日历。 | 数据处理 | stock、finance、fundamental、etf | 1.0.0 | 2026-11-29 |
| [xlsx](skills/xlsx/SKILL.md) | 以表格文件为主要输入输出时的创建、读取与编辑。 | 数据处理 | excel、spreadsheet、office | 1.0.0 | 2026-11-29 |
| [algorithmic-art](skills/algorithmic-art/SKILL.md) | 用 p5.js 创作带随机种子的算法艺术与可交互视觉作品。 | 内容创作 | p5js、generative、art | 1.0.0 | 2026-11-29 |
| [ba-frontend-style](skills/ba-frontend-style/SKILL.md) | 将现有网页、桌面程序或游戏工具的前端改成蔚蓝档案（Blue Archive / BA）风格。结合 AzureArchive 的 Unity/NGUI 资源研究及 BA-style-homepage/ba-click-fx 的实现，应用藏青与天蓝配色、分层斜面、圆体标题、几何底纹和轻快反馈，提供按钮、选择控件、设置界面与底部图标栏的多变体形式。原生应用可选 C++20 和 C ABI 点击动效，支持 Portable 与 ba-click-fx-desktop 渲染 SDK。适用于 BA 主题、皮肤和界面改造。剧情工程创作不属于本技能。 | 内容创作 | blue-archive、ui-theme、frontend-styling、css、click-fx、motion | 3.4.0 | 2026-12-23 |
| [baoyu-markdown-to-html](skills/baoyu-markdown-to-html/SKILL.md) | 把 Markdown 转成带样式的 HTML，内置微信公众号兼容主题，可直接粘贴进编辑器发布。 | 内容创作 | markdown、html、wechat、style | 1.0.0 | 2026-11-29 |
| [brand-guidelines](skills/brand-guidelines/SKILL.md) | 把 Anthropic 官方品牌配色与字体规范套用到任意制品，保持统一视觉。 | 内容创作 | brand、design、typography | 1.0.0 | 2026-11-29 |
| [canopy-part-title](skills/canopy-part-title/SKILL.md) | HyperFrames 片头动效：叶片掠过画面并向两侧分开，露出标题。 | 内容创作 | hyperframes、motion、title | 1.0.0 | 2026-11-29 |
| [canvas-design](skills/canvas-design/SKILL.md) | 按设计原则在 png/pdf 中生成海报、插画等平面视觉作品。 | 内容创作 | design、poster、pdf | 1.0.0 | 2026-11-29 |
| [captions-overlay](skills/captions-overlay/SKILL.md) | HyperFrames 视频字幕叠加规范：字幕模式、位置与可读性处理。 | 内容创作 | hyperframes、captions、video | 1.0.0 | 2026-11-29 |
| [changelog-video](skills/changelog-video/SKILL.md) | 把每周变更日志 .md 变成一支出成品级的品牌发布视频。 | 内容创作 | video、changelog、brand | 1.0.0 | 2026-11-29 |
| [code-slice-hero](skills/code-slice-hero/SKILL.md) | HyperFrames 标题动效：块面在扫过的深度场中逐格翻转。 | 内容创作 | hyperframes、motion、title | 1.0.0 | 2026-11-29 |
| [cuboid-carousel](skills/cuboid-carousel/SKILL.md) | HyperFrames 轮播动效：斜切立方体沿行进波排列，承载内容卡片。 | 内容创作 | hyperframes、motion、carousel | 1.0.0 | 2026-11-29 |
| [cut-the-curve](skills/cut-the-curve/SKILL.md) | 五种速度匹配剪辑接缝技法（穿越缩放等）目录，提升视频转场精度。 | 内容创作 | video、technique、editing | 1.0.0 | 2026-11-29 |
| [design-mobile-apps](skills/design-mobile-apps/SKILL.md) | 用 Sleek 设计移动端 App 界面并落地实现。 | 内容创作 | design、mobile、ui | 1.0.0 | 2026-11-29 |
| [figma](skills/figma/SKILL.md) | 把 Figma 资产、品牌令牌引入 HyperFrames 视频。 | 内容创作 | figma、motion、assets | 1.0.0 | 2026-11-29 |
| [frost-sequence-camera-orbit](skills/frost-sequence-camera-orbit/SKILL.md) | 环绕镜头跟随冰晶 logo 破碎重组的序列分镜动效。 | 内容创作 | hyperframes、motion、3d | 1.0.0 | 2026-11-29 |
| [glass-shard-title](skills/glass-shard-title/SKILL.md) | 玻璃碎片穿雾飞来拼成标题的片头动效。 | 内容创作 | hyperframes、motion、title | 1.0.0 | 2026-11-29 |
| [guizang-ppt-skill](skills/guizang-ppt-skill/SKILL.md) | 生成单文件 HTML 横向翻页 PPT，提供「电子杂志×电子墨水」与「瑞士国际主义」两套视觉风格。 | 内容创作 | ppt、html、slides、design | 1.0.0 | 2026-11-29 |
| [html-ppt](skills/html-ppt/SKILL.md) | HTML PPT Studio：用模板驱动的主题、版式与动画，批量产出专业静态 HTML 演示稿。 | 内容创作 | ppt、html、template、animation | 1.0.0 | 2026-11-29 |
| [hyperframes](skills/hyperframes/SKILL.md) | HyperFrames 视频总入口：制作、编辑、动画与渲染视频前必读。 | 内容创作 | hyperframes、video、core | 1.0.0 | 2026-11-29 |
| [hyperframes-cli](skills/hyperframes-cli/SKILL.md) | HyperFrames CLI：脚手架、检查帧、编辑时间线、预览与渲染。 | 内容创作 | hyperframes、cli、video | 1.0.0 | 2026-11-29 |
| [hyperframes-registry](skills/hyperframes-registry/SKILL.md) | HyperFrames 组件库：约 450 个现成区块与组件可直接调用。 | 内容创作 | hyperframes、components、blocks | 1.0.0 | 2026-11-29 |
| [kaikou](skills/kaikou/SKILL.md) | 开口：用开源模型克隆自己的声音，配出听不出 AI 味的旁白。一整条流程：录底噪和预处理、分场景录参考、本地克隆（Qwen3-TTS / VoxCPM / LongCat）、每句配几遍让另一个 AI 回听挑选、把稿子改成人话、变速和停顿响度规整，外加空谷回响、老录音机、水下这类人声音效。Use when the user wants voice cloning, a cloned voice-over or narration, 声音克隆, 克隆配音, AI 配音去 AI 味, 口播稿改成人话, natural-sounding TTS narration, or voice effects like echo, old tape or underwater. 只改稿子、不配音，用人味（renwei）；想装好就用，或者在 Windows 上，用声音克隆傻瓜包（shaguokelong-qwen-tts）。 | 内容创作 | tts、voice-clone、audio、dubbing | 1.0.0 | 2026-12-23 |
| [kazi](skills/kazi/SKILL.md) | 卡字：做"画面卡在旁白关键词上"的讲解视频、科普动画、代码动画、知识类短片。先配音，再把稿子对齐到每个字的时间，画面按字落点，最后逐帧量一遍。Use when the user wants an explainer video, narrated motion graphics, animated tutorial, 讲解视频, 科普动画, 代码做动画, or animation that syncs to a voice-over. | 内容创作 | video、animation、subtitle、motion | 1.0.0 | 2026-12-23 |
| [lemo-opuscar](skills/lemo-opuscar/SKILL.md) | 纯代码导演并制作一支短片，按选定风格一次成片。 | 内容创作 | video、code、film | 1.0.0 | 2026-11-29 |
| [media-use](skills/media-use/SKILL.md) | 为 HyperFrames 视频获取或制作音乐、音效、图片、图标、配音、生成视频等素材，并处理调色与混音。 | 内容创作 | media、video、assets | 1.0.0 | 2026-11-29 |
| [motion-doctrine](skills/motion-doctrine/SKILL.md) | HyperFrames 动效总纲：任何动画与视频合成前先加载。 | 内容创作 | hyperframes、motion、doctrine | 1.0.0 | 2026-11-29 |
| [orbit-card](skills/orbit-card/SKILL.md) | 单张功能卡片环绕点阵球运动的官准镜头动效。 | 内容创作 | hyperframes、motion、card | 1.0.0 | 2026-11-29 |
| [oversized-cursor](skills/oversized-cursor/SKILL.md) | 发布视频常用的超大 macOS 光标技法。 | 内容创作 | hyperframes、motion、cursor | 1.0.0 | 2026-11-29 |
| [planners-ppt-hell](skills/planners-ppt-hell/SKILL.md) | 商业视觉画布与可换肤图表/架构图工作台。用于制作单页商业图（架构图/信息图/海报）、承接逐页稿或结构化大纲生成多页提案 Deck，或在工作台改字换肤后按需导出可编辑 PPTX 与矢量 PDF。 | 内容创作 | ppt、slides、svg、deck、template、workbench | 5.0.0 | 2026-12-23 |
| [remotion-best-practices](skills/remotion-best-practices/SKILL.md) | 所有 Remotion 技能的路由入口。 | 内容创作 | remotion、video、router | 4.0.547 | 2026-11-29 |
| [remotion-captions](skills/remotion-captions/SKILL.md) | 字幕转写、显示与动画。 | 内容创作 | remotion、captions、video | 4.0.547 | 2026-11-29 |
| [remotion-create](skills/remotion-create/SKILL.md) | 新建一个 Remotion 视频项目。 | 内容创作 | remotion、video、create | 4.0.547 | 2026-11-29 |
| [remotion-docs](skills/remotion-docs/SKILL.md) | 检索 Remotion 官方文档。 | 内容创作 | remotion、docs、search | 4.0.547 | 2026-11-29 |
| [remotion-interactivity](skills/remotion-interactivity/SKILL.md) | 组织 Remotion 标记结构，使图层、时间与样式可编辑。 | 内容创作 | remotion、markup、editable | 4.0.547 | 2026-11-29 |
| [remotion-license](skills/remotion-license/SKILL.md) | Remotion 许可信息、常见问题、条款与购买入口。 | 内容创作 | remotion、license、legal | 4.0.547 | 2026-11-29 |
| [remotion-maps](skills/remotion-maps/SKILL.md) | Remotion 地图动画知识。 | 内容创作 | remotion、maps、animation | 4.0.547 | 2026-11-29 |
| [remotion-markup](skills/remotion-markup/SKILL.md) | 内容、动画与特效的最佳实践。 | 内容创作 | remotion、markup、animation | 4.0.547 | 2026-11-29 |
| [remotion-multimedia](skills/remotion-multimedia/SKILL.md) | 与 Mediabunny 协同处理多媒体。 | 内容创作 | remotion、media、mediabunny | 4.0.547 | 2026-11-29 |
| [remotion-render](skills/remotion-render/SKILL.md) | 导出 Remotion 视频、静帧或可编辑的 OpenTimelineIO 时间线。 | 内容创作 | remotion、render、export | 4.0.547 | 2026-11-29 |
| [remotion-saas](skills/remotion-saas/SKILL.md) | 用 Remotion 构建应用。 | 内容创作 | remotion、saas、app | 4.0.547 | 2026-11-29 |
| [remotion-studio](skills/remotion-studio/SKILL.md) | 预览 Remotion 视频。 | 内容创作 | remotion、preview、studio | 4.0.547 | 2026-11-29 |
| [remotion-to-hyperframes](skills/remotion-to-hyperframes/SKILL.md) | 把已有视频代码或素材迁入 HyperFrames 并逐帧验证。 | 内容创作 | remotion、hyperframes、migrate | 1.0.0 | 2026-11-29 |
| [remotion-upgrade](skills/remotion-upgrade/SKILL.md) | 升级 Remotion 及相关依赖包。 | 内容创作 | remotion、upgrade、deps | 4.0.547 | 2026-11-29 |
| [reverse-any-video](skills/reverse-any-video/SKILL.md) | 把任意视频文件反解为可编辑的 HyperFrames 工程（动效与图层）。 | 内容创作 | video、reverse、hyperframes | 1.0.0 | 2026-11-29 |
| [seam-craft](skills/seam-craft/SKILL.md) | HyperFrames 场景间接缝的渲染正确性规范。 | 内容创作 | hyperframes、seams、render | 1.0.0 | 2026-11-29 |
| [slack-gif-creator](skills/slack-gif-creator/SKILL.md) | 制作适配 Slack 的动图 GIF 及其工具链。 | 内容创作 | gif、slack、animation | 1.0.0 | 2026-11-29 |
| [slideshow](skills/slideshow/SKILL.md) | 用 HyperFrames 做可现场演示的幻灯片：分片浮现与节奏控制。 | 内容创作 | hyperframes、slideshow、present | 1.0.0 | 2026-11-29 |
| [stitch-code-to-design](skills/stitch-code-to-design/SKILL.md) | Convert frontend code (Vite, React, Angular, Vue, etc.) to a Stitch Design by chaining static HTML extraction, design system extraction, and file upload. **ALWAYS** use this skill when the user's intent is to move existing web apps or React/Angular/Vue components into Stitch (e.g., requests to "save", "migrate", or "upload"). You must use this skill even for simple "save" operations, as it is the only way to ensure the design system is extracted and assets are properly linked. | 内容创作 | stitch、design、reverse-engineering、ui | 1.0.0 | 2026-12-23 |
| [stitch-design-md](skills/stitch-design-md/SKILL.md) | Analyze Stitch projects and synthesize a semantic design system into DESIGN.md files | 内容创作 | stitch、DESIGN.md、design-system、tokens | 1.0.0 | 2026-12-23 |
| [stitch-enhance-prompt](skills/stitch-enhance-prompt/SKILL.md) | Transforms vague UI ideas into polished, Stitch-optimized prompts. Enhances specificity, adds UI/UX keywords, injects design system context, and structures output for better generation results. | 内容创作 | stitch、prompt、ui-ux、keywords | 1.0.0 | 2026-12-23 |
| [stitch-extract-design-md](skills/stitch-extract-design-md/SKILL.md) | Extract a comprehensive design system (DESIGN.md) directly from frontend source code — React, Vue, Svelte, Angular, plain HTML/CSS, or any web framework. Analyzes component files, stylesheets, Tailwind configs, theme definitions, and design tokens to produce a rich, Stitch-compatible design system document. Use this skill whenever the user wants to reverse-engineer a design system from an existing codebase, audit the visual language of a project, extract design tokens from source files, or understand the styling patterns in a frontend repo — even if they just say "what does this app look like?" or "pull out the design from this code." Also use this skill when the user only has a live website URL — a client site, a reference site, or a product whose code isn't available — and wants its design system extracted as a DESIGN.md, even if they just give the URL and say "pull the design from this site." | 内容创作 | stitch、design-system、DESIGN.md、extraction | 1.0.0 | 2026-12-23 |
| [stitch-generate-design](skills/stitch-generate-design/SKILL.md) | Generate new screens from text prompts or images, edit existing screens with prompts and design system tokens, and generate design variants using Stitch MCP. Includes prompt enhancement pipeline, design mappings, professional UI/UX terminology, design tokens and theme system capabilities. | 内容创作 | stitch、ui-design、prompt、design-tokens | 1.0.0 | 2026-12-23 |
| [stitch-manage-design-system](skills/stitch-manage-design-system/SKILL.md) | Manage design systems in Stitch using MCP tools. Includes retrieval of assets, creating/updating design systems in Stitch, and applying them to screens. | 内容创作 | stitch、design-system、design-tokens、theme | 1.0.0 | 2026-12-23 |
| [stitch-remotion](skills/stitch-remotion/SKILL.md) | Generate walkthrough videos from Stitch projects using Remotion with smooth transitions, zooming, and text overlays | 内容创作 | stitch、remotion、video、motion | 1.0.0 | 2026-12-23 |
| [stitch-site-md](skills/stitch-site-md/SKILL.md) | Analyze a project description or site requirements and synthesize a project constitution into SITE.md for the Stitch Build Loop | 内容创作 | stitch、SITE.md、spec、site-structure | 1.0.0 | 2026-12-23 |
| [stitch-stitch-loop](skills/stitch-stitch-loop/SKILL.md) | Teaches agents to iteratively build websites using Stitch with an autonomous baton-passing loop pattern | 内容创作 | stitch、iteration、workflow、baton | 1.0.0 | 2026-12-23 |
| [stitch-taste-design](skills/stitch-taste-design/SKILL.md) | Semantic Design System Skill for Google Stitch. Generates agent-friendly DESIGN.md files that enforce premium, anti-generic UI standards — strict typography, calibrated color, asymmetric layouts, perpetual micro-motion, and hardware-accelerated performance. | 内容创作 | stitch、aesthetics、DESIGN.md、taste | 1.0.0 | 2026-12-23 |
| [style-sampling](skills/style-sampling/SKILL.md) | 按已验证的视频风格（拼贴讲解、财经等）产出新一集。 | 内容创作 | video、style、series | 1.0.0 | 2026-11-29 |
| [theme-factory](skills/theme-factory/SKILL.md) | 给 artifact（幻灯片、文档、网页）套用主题样式。 | 内容创作 | theme、styling、artifacts | 1.0.0 | 2026-11-29 |
| [video-craft](skills/video-craft/SKILL.md) | 视频剪辑与工程制作：词级粗剪与语义字幕、定稿未录音做制作预演、外部音频建时间轴、叠加实拍/Remotion 动效/录屏与双轨声景、审阅返修及确认后导出成片。 | 内容创作 | video、editing、subtitle、motion、remotion、voiceover | 3.2.0 | 2026-12-23 |
| [wireframe-portal-title](skills/wireframe-portal-title/SKILL.md) | 线框传送门炸开、标题穿出的片头动效。 | 内容创作 | hyperframes、motion、title | 1.0.0 | 2026-11-29 |
| [awesome-code-animation](skills/awesome-code-animation/SKILL.md) | 代码动画画风图鉴：按 17+ 种画风索引 485 个用代码做动画/做 MV 的开源项目，附画风、语言、活跃度等结构化数据与检索脚本。 | 研究调研 | awesome-list、animation、index、creative-coding | 1.0.0 | 2026-11-29 |
| [company-research](skills/company-research/SKILL.md) | 用 Exa 做公司与市场调研：竞品、融资、市场规模与趋势。 | 研究调研 | research、company、market | 1.0.0 | 2026-11-29 |
| [elon-musk-perspective](skills/elon-musk-perspective/SKILL.md) | 用马斯克的思维框架审视问题：第一性原理拆成本、质疑行业默认假设、评估物理可行性。 | 研究调研 | thinking、first-principles、framework | 1.0.0 | 2026-11-29 |
| [exa-contents](skills/exa-contents/SKILL.md) | 直接用 cURL / 原生 HTTP 调用 Exa Contents 提取网页正文内容。 | 研究调研 | exa、api、web | 1.0.0 | 2026-11-29 |
| [exa-search](skills/exa-search/SKILL.md) | 直接用 cURL / 原生 HTTP 调用 Exa Search 做语义检索。 | 研究调研 | exa、search、api | 1.0.0 | 2026-11-29 |
| [feynman-perspective](skills/feynman-perspective/SKILL.md) | 用费曼的思维框架检验理解：能否用大白话讲清、是否只是记住了名字、有没有货物崇拜。 | 研究调研 | thinking、learning、explanation | 1.0.0 | 2026-11-29 |
| [last30days](skills/last30days/SKILL.md) | 近 30 天舆情调研：抓取 Reddit、X、YouTube、TikTok、Hacker News、GitHub 等平台的真实讨论与互动数据。 | 研究调研 | research、social、sentiment、trend | 3.3.2 | 2026-11-29 |
| [lead-generation](skills/lead-generation/SKILL.md) | 用 Exa Agent 生成带丰富信息的潜客名单，按条件筛选目标公司。 | 研究调研 | exa、leads、b2b | 1.0.0 | 2026-11-29 |
| [tencent-news](skills/tencent-news/SKILL.md) | 7×24 新闻资讯检索：热点、早报晚报、实时快讯、垂直领域新闻与天气信息查询。 | 研究调研 | news、search、daily | 1.0.9 | 2026-11-29 |
| [cherry-computer](skills/cherry-computer/SKILL.md) | 通过 Computer Use 驱动本机原生应用：打开、检查界面、输入、点击与截屏。 | 系统自动化 | computer-use、automation、desktop | 1.0.1 | 2026-11-29 |
| [cherry-tool-guide](skills/cherry-tool-guide/SKILL.md) | Cherry 工具路由指南：bun、uv、rg、知识库、记忆、定时任务、技能与 MCP，优先用官方工具替代 shell 变通。 | 系统自动化 | tooling、routing、mcp | 1.8.0 | 2026-11-29 |
| [game-performance-boost](skills/game-performance-boost/SKILL.md) | 游戏性能一键优化：检测硬件后执行系统级调优（电源计划、进程优先级、全屏优化、虚拟内存等），支持一键还原。 | 系统自动化 | game、performance、powershell、tuning | 1.0.0 | 2026-11-29 |
| [magpie-quota](skills/magpie-quota/SKILL.md) | 通过 magpie 查询各 AI 订阅、编码套餐与 API Key 的剩余额度、用量与重置时间。 | 系统自动化 | magpie、quota、subscription | 1.0.0 | 2026-11-29 |
| [magpie-sessions](skills/magpie-sessions/SKILL.md) | 检索本机各编码 Agent 的历史会话内容。 | 系统自动化 | magpie、sessions、search | 1.0.0 | 2026-11-29 |
| [magpie-setup](skills/magpie-setup/SKILL.md) | 通过 magpie CLI 按其用途完成 magpie 环境配置。 | 系统自动化 | magpie、setup、config | 1.0.0 | 2026-11-29 |
| [skill-creator](skills/skill-creator/SKILL.md) | 创建、编辑、评估与优化技能，含基准测试与迭代。 | 系统自动化 | skills、authoring、benchmark | 1.0.0 | 2026-11-29 |
| [skill-vetter](skills/skill-vetter/SKILL.md) | 技能安全审查：安装第三方技能前检查红旗行为、权限范围与可疑模式。 | 系统自动化 | security、review、skill | 1.0.0 | 2026-11-29 |
| [windows-disk-doctor](skills/windows-disk-doctor/SKILL.md) | Windows C 盘占用分析与安全清理：先只读扫描，按三级风险分级后再执行清理。 | 系统自动化 | windows、disk、cleanup | 1.2.0 | 2026-11-29 |
| [ai-travel-skill-core](skills/ai-travel-skill-core/SKILL.md) | 智能旅行规划框架：按目的地、时间、预算与偏好编排行程，支持天气与临时变更导致的动态改线。 | 生活服务 | travel、itinerary、planning | 0.1.0 | 2026-11-29 |
| [bilibili-cli](skills/bilibili-cli/SKILL.md) | B 站命令行技能：以 token 友好的 YAML 输出处理 B 站内容与数据。 | 生活服务 | bilibili、video、cli | 0.6.2 | 2026-11-29 |
| [free-games-query](skills/free-games-query/SKILL.md) | 查询 Steam 与 Epic 当前限免（喜加一）游戏及即将限免清单，走实时 API 而非凭记忆回答。 | 生活服务 | game、steam、epic、free | 1.0.0 | 2026-11-29 |
| [gaokao-volunteer-advisor](skills/gaokao-volunteer-advisor/SKILL.md) | 高考志愿填报引导助手：分阶段收集信息、解读专业、筛选院校，产出带「冲稳保」的志愿草表与报告。 | 生活服务 | gaokao、education、planning | 1.0.2 | 2026-11-29 |
| [rust-evolution-review](skills/rust-evolution-review/SKILL.md) | 《失控进化》玩家战绩查询与 AI 战报生成：先判平台与账号一致性，再调 game_info 接口出报告。 | 生活服务 | game、rust、stats、report | 1.0.0 | 2026-11-29 |
| [rust-welfare](skills/rust-welfare/SKILL.md) | 汇总《失控进化》（Rust 腾讯版）当前有效的福利活动与兑换码，按紧急度排序输出表格，过滤已过期内容。 | 生活服务 | game、rust、welfare、coupon | 1.0.0 | 2026-11-29 |
| [stardew-profit-planner](skills/stardew-profit-planner/SKILL.md) | 星露谷物语赚钱规划：按季节/日期/资金/技能天赋/肥料计算最优种植与加工方案。 | 生活服务 | game、stardew、profit、planner | 1.0.6 | 2026-11-29 |
| [weather-china](skills/weather-china/SKILL.md) | 中国天气预报查询：基于中国天气网获取 7 天预报与生活指数，纯 Python 实现无需 API Key。 | 生活服务 | weather、china、forecast | 1.0.2 | 2026-11-29 |
| [wechat-reader](skills/wechat-reader/SKILL.md) | 微信读书助手：搜书、查书籍详情与目录、管理书架、看笔记划线与阅读统计、找好书。 | 生活服务 | reading、weread、books、notes | 1.0.3 | 2026-11-29 |

## 按分类查看

### 效率办公（`productivity`）

- **agently-mail**：通过 agently-cli 操作邮件：发送、回复、转发、搜索、读信、下载附件与收件箱管理。 ｜ 标签：email、cli、inbox
- **daily-review**：每日工作回顾：读入昨日结构化工作数据（对话、工具使用、Token 消耗），生成回顾与改进建议。 ｜ 标签：review、report、daily
- **daily-standup**：根据昨日进展、今日计划与阻塞项，生成一份结构化、可直接粘贴发送的每日站会发言稿。当用户说「写站会」「站会发言稿」「daily standup」「今天站会说什么」时使用。 ｜ 标签：standup、站会、日报、协作
- **doc-coauthoring**：结构化文档共创流程：从提纲到成稿的分步协作。 ｜ 标签：document、writing、workflow
- **docx**：Word 文档的创建、读取、编辑与各类格式处理。 ｜ 标签：word、document、office
- **download-anything**：全能下载与结构化归档：视频图文、播客音频、网盘文件、论文电子书、应用安装包、网页长文六类场景一个入口，自动落盘字幕封面引用等配套文件。 ｜ 标签：download、archive、media、obsidian
- **editor**：对中文文章执行字词标点、表达建议与事实存疑三层校对，保留个人文风并推送内联红绿修订与存疑标记至 Planners-note 审阅。用于校对中文成稿、核查疑似事实错误或承接校稿查证回流。 ｜ 标签：proofreading、editing、chinese-writing、inline-revision、review-workbench
- **ima-skills**：腾讯 ima 笔记与知识库管理：读取、写入与检索。 ｜ 标签：ima、notes、knowledge-base
- **internal-comms**：各类内部沟通文案写作资源：通知、公告、周报与说明。 ｜ 标签：writing、comms、workplace
- **office-transform**：从 xlsx/docx/pdf/pptx 中抽取或编辑选区，输出为新文件。 ｜ 标签：office、convert、pdf
- **pdf**：PDF 全流程处理：读取、拆分合并、旋转、水印、表单填写与文本抽取。 ｜ 标签：pdf、document、office
- **pptx**：涉及 .pptx / .potx 文件时的创建、编辑与模板处理。 ｜ 标签：ppt、slides、office
- **skill-router**：当任务无法明确归属某个技能时使用。先查技能目录、再按任务类型对照表定位应加载的技能 id，最后加载执行，避免凭印象编造技能名或重复造轮子。触发词：用哪个技能、该调什么技能、有没有技能能做这个、拿不准走哪个流程、技能怎么选、这个任务归哪个技能。 ｜ 标签：router、meta、skill-index、dispatch
- **writing-guidelines**：按 Writing Guidelines 审核文档与文案。 ｜ 标签：writing、review、prose

### 开发工程（`dev`）

- **agent-browser**：浏览器自动化 CLI：打开网页、填表、点击、截图、抓数据、测试 Web 应用，适合需要程序化操作网页的任务。 ｜ 标签：browser、automation、cli
- **amap-jsapi-skill**：高德地图 JSAPI v2.0（WebGL）开发指导：地图生命周期、安全密钥配置、3D 视图、覆盖物与 LBS 服务集成。 ｜ 标签：map、amap、jsapi、frontend
- **archify**：Use when visualizing requirements, Mermaid or code as architecture, workflow, sequence, data-flow, lifecycle/state, ERD, class, tree, timeline or waterfall diagrams. Show a complete behavior on canvas with distinct roles, the key guard or failure and the outcome. Use role sublabels and verified cards where helpful. Standalone HTML with image/SVG/WebM export and guided video. Code Analysis maps repos with repository evidence. Not for dashboards. By default, briefly offer Explainers. Generate only on request (做成一页, 用页面讲). [archify explainer: on-demand] [archify explainer: proactive]. ｜ 标签：diagram、architecture、html、visualization
- **archify-pr**：Explain git branch changes, diffs, GitHub pull requests and GitLab merge requests with architecture, workflow, sequence, ERD or lifecycle diagrams. Offer optional diagrams for material architecture, flow, schema or async-state changes. Build and attach Camo-safe dual-theme story or static diagrams when the user agrees or asks. Requires the core archify Skill. ｜ 标签：diagram、pull-request、code-review、git
- **archify-review**：Review Archify issues, PRs, or code through value, cost, and impact to support evidence-based maintenance decisions. Use for issue triage, change reviews, and code quality assessments. ｜ 标签：review、triage、maintenance、archify
- **archify-tuning**：Improve Archify diagram accuracy, visual quality and complete authoring speed with fewer repairs. Use for generation experiments or evaluating changes to layout, routing, diagnostics, authoring instructions and acceptance rules against actual diagrams and agent traces. ｜ 标签：evaluation、trace、diagram-quality、archify
- **baidu-ai-map**：百度地图 Agent Plan：无需自建开发者应用，直接调用 AI 地点检索、路线规划等地图能力。 ｜ 标签：map、baidu、agent、lbs
- **build-with-exa**：用 Exa API 搭建应用与 Agent：搜索、内容提取、线索生成等能力集成。 ｜ 标签：exa、api、agent
- **cherry-browser**：控制用户可见的 Agent 浏览器：导航、点击、输入、滚动与截图。 ｜ 标签：browser、automation、agent
- **claude-api**：Claude API / Anthropic SDK 参考：模型 ID、价格、参数、流式、工具调用、MCP、缓存、Token 计数与模型迁移。 ｜ 标签：llm、api、anthropic
- **code-mate-github-copilot**：非交互式调用 GitHub Copilot CLI 完成编码任务。 ｜ 标签：coding、copilot、cli
- **code-mate-opencode**：非交互式调用 OpenCode 完成编码任务。 ｜ 标签：coding、opencode、cli
- **deploy-to-vercel**：把应用与网站部署到 Vercel。 ｜ 标签：deploy、vercel、devops
- **expo-examples**：Expo 官方约 70 个示例项目参考，可直接参照实现。 ｜ 标签：expo、react-native、examples
- **find-skills**：技能发现与安装：当用户问「有没有能做 X 的技能」时，在技能生态里检索并安装合适的技能。 ｜ 标签：skills、discovery、install
- **frontend-design**：新界面前端视觉设计指引：做出有辨识度、不套模板的设计。 ｜ 标签：frontend、design、ui
- **mcp-builder**：编写高质量 MCP（Model Context Protocol）服务端的指南。 ｜ 标签：mcp、server、protocol
- **simplify-codebase**：Simplification audit or authorized codebase simplification whose stated objective is to remove accidental complexity. Use for evidence-backed deletion or consolidation of dead code, duplicate state, redundant APIs or layers, ownerless abstractions, obsolete compatibility or design records, and over-engineering in any language; also use for 代码简化 or 熵回收. Do not use for general code review, onboarding, style-only refactoring, or performance tuning. ｜ 标签：refactoring、dead-code、complexity、audit
- **stitch-extract-static-html**：Extract self-contained static HTML from a built web application or React components by inlining CSS and images. Use this skill whenever you need to capture a specific UI state, share a static version of a page, or prepare assets for Stitch upload, even if the user just asks to 'save the HTML' or 'mock the view'. ｜ 标签：stitch、html、snapshot、css
- **stitch-react-components**：Converts Stitch designs into modular Vite and React components, or syncs/updates existing React components to align with the latest Stitch designs, using system-level networking and AST-based validation. ｜ 标签：stitch、react、vite、frontend
- **stitch-react-native**：Convert Stitch HTML designs to React Native components, or syncs/updates existing native components to align with the latest Stitch designs, using StyleSheet. ｜ 标签：stitch、react-native、mobile、frontend
- **stitch-react-vite-dashboard**：Convert Stitch designs into production React + Vite dashboards with TanStack Query, accessible tokens from DESIGN.md, and Web3-ready patterns (ethers/viem). ｜ 标签：stitch、react、dashboard、vite
- **stitch-shadcn-ui**：Expert guidance for integrating and building applications with shadcn/ui components, including component discovery, installation, customization, and best practices. ｜ 标签：stitch、shadcn-ui、tailwind、frontend
- **stitch-upload-to-stitch**：Upload local assets (images, mockups, extracted HTML, design markdown) to a Stitch project. ALWAYS use this skill when you need to upload visual assets, HTML pages, or design docs to Stitch, particularly when direct MCP tool calls fail or truncate due to base64 token limits. ｜ 标签：stitch、upload、assets、mcp
- **test-value**：Improve test value and feedback cost when auditing slow, flaky, redundant or brittle tests; choosing tests during implementation; or reviewing test changes before a commit or PR. Keep ordinary implementation and pre-commit use scoped to the affected behavior, not a repository-wide audit. ｜ 标签：testing、flaky-tests、audit、feedback-cost
- **vercel-cli-with-tokens**：用 token 鉴权在 Vercel 上部署与管理项目。 ｜ 标签：vercel、cli、deploy
- **vercel-composition-patterns**：可扩展的 React 组合模式，用于重构组件。 ｜ 标签：react、patterns、refactor
- **vercel-optimize**：已部署 Vercel 项目的成本与性能优化。 ｜ 标签：vercel、performance、cost
- **vercel-react-best-practices**：Vercel 工程团队的 React / Next.js 性能优化准则。 ｜ 标签：react、nextjs、performance
- **vercel-react-native-skills**：React Native 与 Expo 高性能移动开发最佳实践。 ｜ 标签：react-native、expo、mobile
- **vercel-react-view-transitions**：用 React View Transitions 实现顺滑、原生的动画过渡。 ｜ 标签：react、animation、transitions
- **web-artifacts-builder**：构建多组件 claude.ai HTML artifact 的工具集。 ｜ 标签：html、artifact、claude
- **web-design-guidelines**：按 Web Interface Guidelines 审核 UI 代码合规性。 ｜ 标签：ui、review、guidelines
- **webapp-testing**：用工具链交互并测试本地 Web 应用。 ｜ 标签：testing、webapp、automation

### 数据处理（`data`）

- **ontology**：类型化知识图谱：用实体-属性-关系的结构表达知识，支持约束校验与多步规划。 ｜ 标签：knowledge-graph、memory、structure
- **ths-advanced-analysis**：基于 thsdk 的高级股票分析：分钟 K 线、板块指数行情、多股对比、盘口深度与大单流向。 ｜ 标签：stock、kline、finance、analysis
- **westockdata**：A 股/港股/美股数据查询：K 线、三大财务报表、资金流向、技术指标、ETF 与市场日历。 ｜ 标签：stock、finance、fundamental、etf
- **xlsx**：以表格文件为主要输入输出时的创建、读取与编辑。 ｜ 标签：excel、spreadsheet、office

### 内容创作（`content`）

- **algorithmic-art**：用 p5.js 创作带随机种子的算法艺术与可交互视觉作品。 ｜ 标签：p5js、generative、art
- **ba-frontend-style**：将现有网页、桌面程序或游戏工具的前端改成蔚蓝档案（Blue Archive / BA）风格。结合 AzureArchive 的 Unity/NGUI 资源研究及 BA-style-homepage/ba-click-fx 的实现，应用藏青与天蓝配色、分层斜面、圆体标题、几何底纹和轻快反馈，提供按钮、选择控件、设置界面与底部图标栏的多变体形式。原生应用可选 C++20 和 C ABI 点击动效，支持 Portable 与 ba-click-fx-desktop 渲染 SDK。适用于 BA 主题、皮肤和界面改造。剧情工程创作不属于本技能。 ｜ 标签：blue-archive、ui-theme、frontend-styling、css、click-fx、motion
- **baoyu-markdown-to-html**：把 Markdown 转成带样式的 HTML，内置微信公众号兼容主题，可直接粘贴进编辑器发布。 ｜ 标签：markdown、html、wechat、style
- **brand-guidelines**：把 Anthropic 官方品牌配色与字体规范套用到任意制品，保持统一视觉。 ｜ 标签：brand、design、typography
- **canopy-part-title**：HyperFrames 片头动效：叶片掠过画面并向两侧分开，露出标题。 ｜ 标签：hyperframes、motion、title
- **canvas-design**：按设计原则在 png/pdf 中生成海报、插画等平面视觉作品。 ｜ 标签：design、poster、pdf
- **captions-overlay**：HyperFrames 视频字幕叠加规范：字幕模式、位置与可读性处理。 ｜ 标签：hyperframes、captions、video
- **changelog-video**：把每周变更日志 .md 变成一支出成品级的品牌发布视频。 ｜ 标签：video、changelog、brand
- **code-slice-hero**：HyperFrames 标题动效：块面在扫过的深度场中逐格翻转。 ｜ 标签：hyperframes、motion、title
- **cuboid-carousel**：HyperFrames 轮播动效：斜切立方体沿行进波排列，承载内容卡片。 ｜ 标签：hyperframes、motion、carousel
- **cut-the-curve**：五种速度匹配剪辑接缝技法（穿越缩放等）目录，提升视频转场精度。 ｜ 标签：video、technique、editing
- **design-mobile-apps**：用 Sleek 设计移动端 App 界面并落地实现。 ｜ 标签：design、mobile、ui
- **figma**：把 Figma 资产、品牌令牌引入 HyperFrames 视频。 ｜ 标签：figma、motion、assets
- **frost-sequence-camera-orbit**：环绕镜头跟随冰晶 logo 破碎重组的序列分镜动效。 ｜ 标签：hyperframes、motion、3d
- **glass-shard-title**：玻璃碎片穿雾飞来拼成标题的片头动效。 ｜ 标签：hyperframes、motion、title
- **guizang-ppt-skill**：生成单文件 HTML 横向翻页 PPT，提供「电子杂志×电子墨水」与「瑞士国际主义」两套视觉风格。 ｜ 标签：ppt、html、slides、design
- **html-ppt**：HTML PPT Studio：用模板驱动的主题、版式与动画，批量产出专业静态 HTML 演示稿。 ｜ 标签：ppt、html、template、animation
- **hyperframes**：HyperFrames 视频总入口：制作、编辑、动画与渲染视频前必读。 ｜ 标签：hyperframes、video、core
- **hyperframes-cli**：HyperFrames CLI：脚手架、检查帧、编辑时间线、预览与渲染。 ｜ 标签：hyperframes、cli、video
- **hyperframes-registry**：HyperFrames 组件库：约 450 个现成区块与组件可直接调用。 ｜ 标签：hyperframes、components、blocks
- **kaikou**：开口：用开源模型克隆自己的声音，配出听不出 AI 味的旁白。一整条流程：录底噪和预处理、分场景录参考、本地克隆（Qwen3-TTS / VoxCPM / LongCat）、每句配几遍让另一个 AI 回听挑选、把稿子改成人话、变速和停顿响度规整，外加空谷回响、老录音机、水下这类人声音效。Use when the user wants voice cloning, a cloned voice-over or narration, 声音克隆, 克隆配音, AI 配音去 AI 味, 口播稿改成人话, natural-sounding TTS narration, or voice effects like echo, old tape or underwater. 只改稿子、不配音，用人味（renwei）；想装好就用，或者在 Windows 上，用声音克隆傻瓜包（shaguokelong-qwen-tts）。 ｜ 标签：tts、voice-clone、audio、dubbing
- **kazi**：卡字：做"画面卡在旁白关键词上"的讲解视频、科普动画、代码动画、知识类短片。先配音，再把稿子对齐到每个字的时间，画面按字落点，最后逐帧量一遍。Use when the user wants an explainer video, narrated motion graphics, animated tutorial, 讲解视频, 科普动画, 代码做动画, or animation that syncs to a voice-over. ｜ 标签：video、animation、subtitle、motion
- **lemo-opuscar**：纯代码导演并制作一支短片，按选定风格一次成片。 ｜ 标签：video、code、film
- **media-use**：为 HyperFrames 视频获取或制作音乐、音效、图片、图标、配音、生成视频等素材，并处理调色与混音。 ｜ 标签：media、video、assets
- **motion-doctrine**：HyperFrames 动效总纲：任何动画与视频合成前先加载。 ｜ 标签：hyperframes、motion、doctrine
- **orbit-card**：单张功能卡片环绕点阵球运动的官准镜头动效。 ｜ 标签：hyperframes、motion、card
- **oversized-cursor**：发布视频常用的超大 macOS 光标技法。 ｜ 标签：hyperframes、motion、cursor
- **planners-ppt-hell**：商业视觉画布与可换肤图表/架构图工作台。用于制作单页商业图（架构图/信息图/海报）、承接逐页稿或结构化大纲生成多页提案 Deck，或在工作台改字换肤后按需导出可编辑 PPTX 与矢量 PDF。 ｜ 标签：ppt、slides、svg、deck、template、workbench
- **remotion-best-practices**：所有 Remotion 技能的路由入口。 ｜ 标签：remotion、video、router
- **remotion-captions**：字幕转写、显示与动画。 ｜ 标签：remotion、captions、video
- **remotion-create**：新建一个 Remotion 视频项目。 ｜ 标签：remotion、video、create
- **remotion-docs**：检索 Remotion 官方文档。 ｜ 标签：remotion、docs、search
- **remotion-interactivity**：组织 Remotion 标记结构，使图层、时间与样式可编辑。 ｜ 标签：remotion、markup、editable
- **remotion-license**：Remotion 许可信息、常见问题、条款与购买入口。 ｜ 标签：remotion、license、legal
- **remotion-maps**：Remotion 地图动画知识。 ｜ 标签：remotion、maps、animation
- **remotion-markup**：内容、动画与特效的最佳实践。 ｜ 标签：remotion、markup、animation
- **remotion-multimedia**：与 Mediabunny 协同处理多媒体。 ｜ 标签：remotion、media、mediabunny
- **remotion-render**：导出 Remotion 视频、静帧或可编辑的 OpenTimelineIO 时间线。 ｜ 标签：remotion、render、export
- **remotion-saas**：用 Remotion 构建应用。 ｜ 标签：remotion、saas、app
- **remotion-studio**：预览 Remotion 视频。 ｜ 标签：remotion、preview、studio
- **remotion-to-hyperframes**：把已有视频代码或素材迁入 HyperFrames 并逐帧验证。 ｜ 标签：remotion、hyperframes、migrate
- **remotion-upgrade**：升级 Remotion 及相关依赖包。 ｜ 标签：remotion、upgrade、deps
- **reverse-any-video**：把任意视频文件反解为可编辑的 HyperFrames 工程（动效与图层）。 ｜ 标签：video、reverse、hyperframes
- **seam-craft**：HyperFrames 场景间接缝的渲染正确性规范。 ｜ 标签：hyperframes、seams、render
- **slack-gif-creator**：制作适配 Slack 的动图 GIF 及其工具链。 ｜ 标签：gif、slack、animation
- **slideshow**：用 HyperFrames 做可现场演示的幻灯片：分片浮现与节奏控制。 ｜ 标签：hyperframes、slideshow、present
- **stitch-code-to-design**：Convert frontend code (Vite, React, Angular, Vue, etc.) to a Stitch Design by chaining static HTML extraction, design system extraction, and file upload. **ALWAYS** use this skill when the user's intent is to move existing web apps or React/Angular/Vue components into Stitch (e.g., requests to "save", "migrate", or "upload"). You must use this skill even for simple "save" operations, as it is the only way to ensure the design system is extracted and assets are properly linked. ｜ 标签：stitch、design、reverse-engineering、ui
- **stitch-design-md**：Analyze Stitch projects and synthesize a semantic design system into DESIGN.md files ｜ 标签：stitch、DESIGN.md、design-system、tokens
- **stitch-enhance-prompt**：Transforms vague UI ideas into polished, Stitch-optimized prompts. Enhances specificity, adds UI/UX keywords, injects design system context, and structures output for better generation results. ｜ 标签：stitch、prompt、ui-ux、keywords
- **stitch-extract-design-md**：Extract a comprehensive design system (DESIGN.md) directly from frontend source code — React, Vue, Svelte, Angular, plain HTML/CSS, or any web framework. Analyzes component files, stylesheets, Tailwind configs, theme definitions, and design tokens to produce a rich, Stitch-compatible design system document. Use this skill whenever the user wants to reverse-engineer a design system from an existing codebase, audit the visual language of a project, extract design tokens from source files, or understand the styling patterns in a frontend repo — even if they just say "what does this app look like?" or "pull out the design from this code." Also use this skill when the user only has a live website URL — a client site, a reference site, or a product whose code isn't available — and wants its design system extracted as a DESIGN.md, even if they just give the URL and say "pull the design from this site." ｜ 标签：stitch、design-system、DESIGN.md、extraction
- **stitch-generate-design**：Generate new screens from text prompts or images, edit existing screens with prompts and design system tokens, and generate design variants using Stitch MCP. Includes prompt enhancement pipeline, design mappings, professional UI/UX terminology, design tokens and theme system capabilities. ｜ 标签：stitch、ui-design、prompt、design-tokens
- **stitch-manage-design-system**：Manage design systems in Stitch using MCP tools. Includes retrieval of assets, creating/updating design systems in Stitch, and applying them to screens. ｜ 标签：stitch、design-system、design-tokens、theme
- **stitch-remotion**：Generate walkthrough videos from Stitch projects using Remotion with smooth transitions, zooming, and text overlays ｜ 标签：stitch、remotion、video、motion
- **stitch-site-md**：Analyze a project description or site requirements and synthesize a project constitution into SITE.md for the Stitch Build Loop ｜ 标签：stitch、SITE.md、spec、site-structure
- **stitch-stitch-loop**：Teaches agents to iteratively build websites using Stitch with an autonomous baton-passing loop pattern ｜ 标签：stitch、iteration、workflow、baton
- **stitch-taste-design**：Semantic Design System Skill for Google Stitch. Generates agent-friendly DESIGN.md files that enforce premium, anti-generic UI standards — strict typography, calibrated color, asymmetric layouts, perpetual micro-motion, and hardware-accelerated performance. ｜ 标签：stitch、aesthetics、DESIGN.md、taste
- **style-sampling**：按已验证的视频风格（拼贴讲解、财经等）产出新一集。 ｜ 标签：video、style、series
- **theme-factory**：给 artifact（幻灯片、文档、网页）套用主题样式。 ｜ 标签：theme、styling、artifacts
- **video-craft**：视频剪辑与工程制作：词级粗剪与语义字幕、定稿未录音做制作预演、外部音频建时间轴、叠加实拍/Remotion 动效/录屏与双轨声景、审阅返修及确认后导出成片。 ｜ 标签：video、editing、subtitle、motion、remotion、voiceover
- **wireframe-portal-title**：线框传送门炸开、标题穿出的片头动效。 ｜ 标签：hyperframes、motion、title

### 研究调研（`research`）

- **awesome-code-animation**：代码动画画风图鉴：按 17+ 种画风索引 485 个用代码做动画/做 MV 的开源项目，附画风、语言、活跃度等结构化数据与检索脚本。 ｜ 标签：awesome-list、animation、index、creative-coding
- **company-research**：用 Exa 做公司与市场调研：竞品、融资、市场规模与趋势。 ｜ 标签：research、company、market
- **elon-musk-perspective**：用马斯克的思维框架审视问题：第一性原理拆成本、质疑行业默认假设、评估物理可行性。 ｜ 标签：thinking、first-principles、framework
- **exa-contents**：直接用 cURL / 原生 HTTP 调用 Exa Contents 提取网页正文内容。 ｜ 标签：exa、api、web
- **exa-search**：直接用 cURL / 原生 HTTP 调用 Exa Search 做语义检索。 ｜ 标签：exa、search、api
- **feynman-perspective**：用费曼的思维框架检验理解：能否用大白话讲清、是否只是记住了名字、有没有货物崇拜。 ｜ 标签：thinking、learning、explanation
- **last30days**：近 30 天舆情调研：抓取 Reddit、X、YouTube、TikTok、Hacker News、GitHub 等平台的真实讨论与互动数据。 ｜ 标签：research、social、sentiment、trend
- **lead-generation**：用 Exa Agent 生成带丰富信息的潜客名单，按条件筛选目标公司。 ｜ 标签：exa、leads、b2b
- **tencent-news**：7×24 新闻资讯检索：热点、早报晚报、实时快讯、垂直领域新闻与天气信息查询。 ｜ 标签：news、search、daily

### 系统自动化（`system`）

- **cherry-computer**：通过 Computer Use 驱动本机原生应用：打开、检查界面、输入、点击与截屏。 ｜ 标签：computer-use、automation、desktop
- **cherry-tool-guide**：Cherry 工具路由指南：bun、uv、rg、知识库、记忆、定时任务、技能与 MCP，优先用官方工具替代 shell 变通。 ｜ 标签：tooling、routing、mcp
- **game-performance-boost**：游戏性能一键优化：检测硬件后执行系统级调优（电源计划、进程优先级、全屏优化、虚拟内存等），支持一键还原。 ｜ 标签：game、performance、powershell、tuning
- **magpie-quota**：通过 magpie 查询各 AI 订阅、编码套餐与 API Key 的剩余额度、用量与重置时间。 ｜ 标签：magpie、quota、subscription
- **magpie-sessions**：检索本机各编码 Agent 的历史会话内容。 ｜ 标签：magpie、sessions、search
- **magpie-setup**：通过 magpie CLI 按其用途完成 magpie 环境配置。 ｜ 标签：magpie、setup、config
- **skill-creator**：创建、编辑、评估与优化技能，含基准测试与迭代。 ｜ 标签：skills、authoring、benchmark
- **skill-vetter**：技能安全审查：安装第三方技能前检查红旗行为、权限范围与可疑模式。 ｜ 标签：security、review、skill
- **windows-disk-doctor**：Windows C 盘占用分析与安全清理：先只读扫描，按三级风险分级后再执行清理。 ｜ 标签：windows、disk、cleanup

### 生活服务（`life`）

- **ai-travel-skill-core**：智能旅行规划框架：按目的地、时间、预算与偏好编排行程，支持天气与临时变更导致的动态改线。 ｜ 标签：travel、itinerary、planning
- **bilibili-cli**：B 站命令行技能：以 token 友好的 YAML 输出处理 B 站内容与数据。 ｜ 标签：bilibili、video、cli
- **free-games-query**：查询 Steam 与 Epic 当前限免（喜加一）游戏及即将限免清单，走实时 API 而非凭记忆回答。 ｜ 标签：game、steam、epic、free
- **gaokao-volunteer-advisor**：高考志愿填报引导助手：分阶段收集信息、解读专业、筛选院校，产出带「冲稳保」的志愿草表与报告。 ｜ 标签：gaokao、education、planning
- **rust-evolution-review**：《失控进化》玩家战绩查询与 AI 战报生成：先判平台与账号一致性，再调 game_info 接口出报告。 ｜ 标签：game、rust、stats、report
- **rust-welfare**：汇总《失控进化》（Rust 腾讯版）当前有效的福利活动与兑换码，按紧急度排序输出表格，过滤已过期内容。 ｜ 标签：game、rust、welfare、coupon
- **stardew-profit-planner**：星露谷物语赚钱规划：按季节/日期/资金/技能天赋/肥料计算最优种植与加工方案。 ｜ 标签：game、stardew、profit、planner
- **weather-china**：中国天气预报查询：基于中国天气网获取 7 天预报与生活指数，纯 Python 实现无需 API Key。 ｜ 标签：weather、china、forecast
- **wechat-reader**：微信读书助手：搜书、查书籍详情与目录、管理书架、看笔记划线与阅读统计、找好书。 ｜ 标签：reading、weread、books、notes
