#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""扫描 skills/ 目录，解析每个 SKILL.md 的 frontmatter，生成 SKILLS_INDEX.md。

用法：
    python scripts/build_index.py            # 生成索引
    python scripts/build_index.py --check    # 只校验，不写文件（有问题时退出码 1）

无第三方依赖。
"""

import argparse
import datetime
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILLS_DIR = ROOT / "skills"
INDEX_FILE = ROOT / "SKILLS_INDEX.md"

REQUIRED_FIELDS = ("name", "description", "category")
CATEGORY_ORDER = ["productivity", "dev", "data", "content", "research", "system", "life"]
CATEGORY_LABEL = {
    "productivity": "效率办公",
    "dev": "开发工程",
    "data": "数据处理",
    "content": "内容创作",
    "research": "研究调研",
    "system": "系统自动化",
    "life": "生活服务",
    "uncategorized": "未分类",
}


AIGC_RE = re.compile(r"^---[ \t]*\r?\n(AIGC:[ \t]*\r?\n(?:[ \t]+.*\r?\n)+)---[ \t]*(?:\r?\n|$)")


def strip_aigc(text):
    """剥掉平台自动写入的 AIGC 标识块，避免挡住真正的技能 frontmatter。"""
    return AIGC_RE.sub("", text, count=1)


def parse_frontmatter(text):
    """极简 YAML frontmatter 解析：只支持一层 key: value、行内列表 [a, b]、块级列表 - a。"""
    meta = {}
    body = text
    m = re.match(r"^---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|$)", text, re.S)
    if not m:
        return meta, body

    raw = m.group(1)
    body = text[m.end():]
    key = None
    for line in raw.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        # 缩进的续行 / 块级列表项
        if line[:1] in (" ", "\t") and key:
            item = line.strip()
            if item.startswith("- "):
                if not isinstance(meta.get(key), list):
                    meta[key] = []
                meta[key].append(item[2:].strip().strip("'\""))
            else:
                if isinstance(meta.get(key), list):
                    meta[key].append(item.strip("'\""))
                else:
                    meta[key] = ((meta.get(key) or "") + " " + item).strip()
            continue
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        key = k.strip()
        v = v.strip()
        if v.startswith("[") and v.endswith("]"):
            meta[key] = [x.strip().strip("'\"") for x in v[1:-1].split(",") if x.strip()]
        elif v in ("|", ">", "|-", ">-", "|+", ">+"):
            meta[key] = ""
        elif v == "":
            meta[key] = []
        else:
            meta[key] = v.strip("'\"")
    return meta, body


def as_list(value):
    if isinstance(value, list):
        return [str(x).strip() for x in value if str(x).strip()]
    if isinstance(value, str) and value.strip():
        return [x.strip() for x in value.split(",") if x.strip()]
    return []


def as_str(value, default=""):
    if isinstance(value, list):
        return ", ".join(str(x) for x in value)
    if value is None:
        return default
    value = str(value).strip()
    return value if value else default


def collect():
    """返回 (skills, problems)。"""
    skills, problems = [], []
    if not SKILLS_DIR.is_dir():
        problems.append(f"skills/ 目录不存在：{SKILLS_DIR}")
        return skills, problems

    for d in sorted(SKILLS_DIR.iterdir()):
        if not d.is_dir() or d.name.startswith("_"):
            continue
        md = d / "SKILL.md"
        if not md.is_file():
            problems.append(f"{d.name}/ 缺少 SKILL.md，已跳过")
            continue

        text = strip_aigc(md.read_text(encoding="utf-8", errors="replace"))
        meta, _ = parse_frontmatter(text)

        missing = [f for f in REQUIRED_FIELDS if not as_str(meta.get(f))]
        if missing:
            problems.append(f"{d.name}/ 缺少必填字段：{', '.join(missing)}")

        name = as_str(meta.get("name"), d.name)
        if name != d.name:
            problems.append(f"{d.name}/ 目录名与 frontmatter name 不一致（name={name}）")

        category = as_str(meta.get("category"), "uncategorized").lower()
        if category not in CATEGORY_LABEL:
            problems.append(f"{d.name}/ category 不在词表内：{category}")
            category = "uncategorized"

        desc = as_str(meta.get("description")).replace("\n", " ").replace("|", "\\|")
        skills.append({
            "dir": d.name,
            "name": name,
            "description": desc or "（未填写）",
            "category": category,
            "tags": as_list(meta.get("tags")),
            "version": as_str(meta.get("version"), "-"),
            "author": as_str(meta.get("author"), "-") or "-",
            "source_url": as_str(meta.get("source_url")),
            "files": sum(1 for p in d.rglob("*") if p.is_file()),
            "mtime": datetime.datetime.fromtimestamp(md.stat().st_mtime).strftime("%Y-%m-%d"),
        })
    return skills, problems


def render(skills, problems):
    today = datetime.date.today().isoformat()
    lines = [
        "# 技能索引",
        "",
        "> 本文件由 `scripts/build_index.py` 自动生成，**请勿手工编辑**。",
        f"> 最后更新：{today} ｜ 共 {len(skills)} 个技能",
        "",
    ]

    if not skills:
        lines += ["_当前仓库还没有收录任何技能。_", ""]
        return "\n".join(lines)

    # 分类统计
    stat = {}
    for s in skills:
        stat[s["category"]] = stat.get(s["category"], 0) + 1
    ordered = [c for c in CATEGORY_ORDER if c in stat]
    ordered += [c for c in stat if c not in ordered]

    lines += ["## 分类统计", "", "| 分类 | 数量 |", "| --- | --- |"]
    for c in ordered:
        lines.append(f"| {CATEGORY_LABEL.get(c, c)}（`{c}`） | {stat[c]} |")
    lines.append(f"| **合计** | **{len(skills)}** |")
    lines.append("")

    # 总览表
    lines += [
        "## 全部技能",
        "",
        "| 技能 | 说明 | 分类 | 标签 | 版本 | 更新 |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for s in sorted(skills, key=lambda x: (CATEGORY_ORDER.index(x["category"])
                                           if x["category"] in CATEGORY_ORDER else 99, x["name"])):
        tags = "、".join(s["tags"]) if s["tags"] else "-"
        lines.append(
            "| [{name}](skills/{dir}/SKILL.md) | {desc} | {cat} | {tags} | {ver} | {mt} |".format(
                name=s["name"], dir=s["dir"], desc=s["description"],
                cat=CATEGORY_LABEL.get(s["category"], s["category"]),
                tags=tags, ver=s["version"], mt=s["mtime"],
            )
        )
    lines.append("")

    # 按分类明细
    lines += ["## 按分类查看", ""]
    for c in ordered:
        lines.append(f"### {CATEGORY_LABEL.get(c, c)}（`{c}`）")
        lines.append("")
        for s in sorted([x for x in skills if x["category"] == c], key=lambda x: x["name"]):
            tags = f" ｜ 标签：{'、'.join(s['tags'])}" if s["tags"] else ""
            lines.append(f"- **{s['name']}**：{s['description']}{tags}")
        lines.append("")

    if problems:
        lines += ["## 待修复问题", ""]
        lines += [f"- {p}" for p in problems]
        lines.append("")

    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser(description="生成 SKILLS_INDEX.md")
    ap.add_argument("--check", action="store_true", help="只校验不写文件")
    args = ap.parse_args()

    skills, problems = collect()
    content = render(skills, problems)

    if args.check:
        if problems:
            print("发现问题：")
            for p in problems:
                print(f"  - {p}")
            return 1
        print(f"校验通过，共 {len(skills)} 个技能。")
        return 0

    INDEX_FILE.write_text(content, encoding="utf-8")
    print(f"已生成 {INDEX_FILE}")
    print(f"收录技能：{len(skills)} 个")
    if problems:
        print("待修复问题：")
        for p in problems:
            print(f"  - {p}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
