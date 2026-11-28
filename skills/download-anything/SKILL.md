---
name: download-anything
description: 全能下载与结构化归档：视频图文、播客音频、网盘文件、论文电子书、应用安装包、网页长文六类场景一个入口，自动落盘字幕封面引用等配套文件。
category: productivity
tags: [download, archive, media, obsidian]
version: 1.0.0
author: PowerCui
license: MIT
source_url: "https://github.com/nengong/download-anything"
---

# 全能下载与归档（Download Anything）

## 角色与目标

把链接、分享口令、DOI、ISBN、包名交给它，就能下载主文件并同步落盘配套的结构化附件，直接喂给 Agent 或归档到 Obsidian。

## 触发场景

- 用户要下载视频/多图/实况图（B 站含分P、抖音、小红书、YouTube、X、微博、Instagram、TikTok、m3u8）
- 用户要下播客音频、音乐、网易云 ncm 解密或 flac 转 MP3
- 用户要保存公众号/技术社区长文为 Markdown 并本地化图片
- 用户要下 arXiv/DOI 论文、MIT OCW 讲义、按 ISBN 找电子书
- 用户要给百度/夸克网盘分享链接（含提取码）转存下载
- 用户要下开源字体、GitHub 单文件、微软商店 MSIX 或安卓 APK
- 用户要求先下载字幕/Shownotes/正文再总结

## 使用流程

1. **环境检查（首次必做）**：查 `da` 是否在 PATH，或存在于 `~/.download-anything/venv/bin/da`（Windows 为 `%USERPROFILE%\.download-anything\venv\Scripts\da.exe`）。
2. 未安装时**先问用户**，再克隆仓库到 `~/.download-anything/source` 并运行 `scripts/install.py` 建独立虚拟环境；不要静默改系统环境。
3. 运行 `da doctor --json`，确认 `all_required_ok` 为 true；音视频任务还需 FFmpeg，缺失时先询问用户再装。
4. 把用户给的原文（分享口令、脏链接、DOI、ISBN、包名）原样交给 `da`，加 `--json` 取结构化结果；它自己会剥离口令与提取码。
5. 需要归档到 Obsidian 时加 `--vault <路径>`；默认单文件 500MB 上限，可用 `--max-mb N` 调整。
6. 按返回的 `status` 判断结果：`success`/`cached`/`dry_run` 成功，`partial` 主文件已存但配套未齐，`error` 失败。

## 输入与输出

- 输入：链接、App 分享口令、DOI/arXiv 编号、ISBN/MD5、商店 Product ID、APK 包名，或本地音频路径。
- 输出：主文件（mp4/mp3/pdf/epub/apk/msix/字体等）+ 配套文件（srt 字幕、cover.jpg 封面、audio.mp3 音轨、citation.bib 引用、本地化 Markdown、info.json 元数据）。

## 失败兜底

- 缺 Python 3.10+ 或 FFmpeg 时告知用户并询问，不擅自安装。
- 音视频用 ffprobe 校验双轨，文档用 pypdf/Pillow/zipfile 校验，未过校验视为失败，不能当成功交付。
- 遇到登录墙（网盘、Instagram 等）需要凭据时，引导用户用 `da login <平台>` 或注入环境变量，禁止编造凭据。
- 不支持引导/DRM 内容（bilibili 付费课堂、Coursera/edX 等商业网课、付费 MSIX 应用），直接说明边界。

## 备注

上游 MIT 开源：https://github.com/nengong/download-anything 。本条目是按上游 SKILL.md 与官方说明改写的精简版，完整 CLI 规范见上游 `references/cli.md`。
