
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
│   └── daily-standup/           # 示例技能
│       └── SKILL.md
├── templates/
│   └── SKILL.md                 # 新建技能的模板
├── scripts/
│   └── build_index.py           # 扫描 skills/ → 重新生成 SKILLS_INDEX.md
└── sources/
    └── subscriptions.yaml       # 外部技能源订阅台账
```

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

规模建议：10~50 个技能时这套结构最舒服。超过之后索引表会变长，再考虑升级到方案 B（自动化元数据抽取 + 质量评分 + 安全分级）。

---

## 5. 后续可升级方向

- [ ] `scripts/build_index.py` 增加 `--check` 模式：校验 frontmatter 必填字段与命名一致性
- [ ] 增加 `scripts/sync_source.py`：从 `subscriptions.yaml` 拉取指定源到 `vendor/` 暂存区供人工挑选
- [ ] 索引增加「最近使用」列，按实际使用频次淘汰僵尸技能
- [ ] 增加 `docs/tag-taxonomy.md` 统一标签词表，避免同义标签泛滥

---

## License

MIT
*（内容由AI生成，仅供参考）*
