
# 收录规范

本仓库只做一件事：**把技能用统一格式存好、能被检索、能直接被 Agent 加载**。所以规范很窄，但必须守。

---

## 1. 目录命名

```
skills/<skill-name>/SKILL.md
skills/<skill-name>/scripts/      # 可选：可执行脚本
skills/<skill-name>/references/   # 可选：参考文档、长资料
skills/<skill-name>/assets/       # 可选：模板、图片等静态资源
```

- `<skill-name>` 用 kebab-case，全小写，单词间用 `-`
- 必须与 `SKILL.md` frontmatter 中的 `name` 完全一致
- 新建技能从 `templates/SKILL.md` 复制；`skills/` 下只放真实技能，以 `_` 开头的目录会被索引脚本跳过

---

## 2. SKILL.md 格式

文件必须以 YAML frontmatter 开头，`---` 包裹：

```markdown
---
name: daily-standup
description: 根据昨日进展生成站会发言稿。当用户说"写个站会""今天站会说什么""汇报下昨天干了啥"时使用。
category: productivity
tags: [standup, report, daily]
version: 0.1.0
author: <your-name>
license: MIT
source_url: ""
---

# 正文：给 Agent 的执行指令
```

### 字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | 是 | 技能标识，kebab-case，与目录名一致 |
| `description` | 是 | **做什么 + 何时触发**，两句以内，触发词要具体 |
| `category` | 是 | 分类，见下方词表 |
| `tags` | 否 | 检索标签，3~5 个足够 |
| `version` | 否 | 语义化版本，默认 `0.1.0` |
| `author` | 否 | 作者 / 来源 |
| `source_url` | 否 | 如果是改写自外部技能，填原始地址，便于回溯与致谢 |
| `license` | 否 | 默认 `MIT` |

### category 词表（暂定，新增前先复用）

| category | 覆盖范围 |
| --- | --- |
| `productivity` | 文档、汇报、待办、日程、邮件 |
| `dev` | 编码、调试、代码审查、Git、CI |
| `data` | 数据清洗、分析、可视化、表格 |
| `content` | 写作、改写、翻译、排版、多媒体 |
| `research` | 检索、调研、信息核实、竞品分析 |
| `system` | 系统操作、文件管理、自动化脚本 |
| `life` | 生活、出行、消费、健康 |

---

## 3. 正文写法

正文是**写给 Agent 的执行指令**，不是写给人的说明书。要求：

1. **先定角色与目标**：一句话说清这个技能在什么身份下完成什么
2. **流程可执行**：步骤用有序列表，每步是动作而非概念
3. **输入输出明确**：标明需要用户提供什么、最终产出形态是什么
4. **失败要有兜底**：信息缺失时怎么问、做不到时怎么答
5. **示例代替空谈**：宁可给一个完整示例，不写三段抽象描述

不要在正文里堆背景知识——长资料放 `references/`，正文只留索引和调用方式。

---

## 4. 新增 / 修改流程

```bash
# 1. 复制模板
mkdir -p skills/my-new-skill && cp templates/SKILL.md skills/my-new-skill/

# 2. 写 SKILL.md（照上面规范）

# 3. 重新生成索引
python scripts/build_index.py

# 4. 提交
git add -A
git commit -m "feat: 新增 my-new-skill"
```

索引文件 `SKILLS_INDEX.md` **不要手改**，每次由脚本重新生成。

---

## 5. 质量红线

- 只收**自己真正会再用**的技能，不做无差别囤积
- 外部技能必须改写后再收：删掉与本机环境无关的部分，标注 `source_url`
- 含密钥、token、个人隐私内容的技能**禁止入库**
- 依赖特定软件版本的技能，在正文里写清版本前提
- **不要使用常规「写文件」方式修改本仓库的 `.md` 文件**：写入操作会被自动在文档顶部插入一段 AIGC 元数据头并覆盖原有 frontmatter（导致 `name`、`description`、`category` 等字段丢失）。如需更新内容，请改用 `edit_file` 做精确替换；若必须重写全文，改用直接写盘接口而非常规保存流程，并在提交前用脚本重新校验索引是否通过 `--check`。
*（内容由AI生成，仅供参考）*
