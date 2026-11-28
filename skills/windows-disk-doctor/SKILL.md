---
name: windows-disk-doctor
description: Windows C 盘占用分析与安全清理：先只读扫描，按三级风险分级后再执行清理。
category: system
tags: [windows, disk, cleanup]
version: 1.2.0
author: magpie
license: 见原文
source_url: ""
---

> 收录自本机 magpie 技能库（`~/.config/magpie/library/skills/windows-disk-doctor`），正文保留原文，外部 references/ 与 scripts/ 未一并纳入。

# Windows 磁盘清理医生（C 盘急救包 · 免费基础版）

## 概述
分析 Windows C 盘空间占用并安全释放空间。核心原则：**先只读扫描生成分级报告，再在用户逐条确认后清理**。绝不自动删除系统关键文件，绝不静默批量删除。

## 触发场景
用户表达以下意图时启用本技能：
- "C盘空间不足 / 清理C盘 / 磁盘分析 / C盘红了 / 释放C盘空间"
- "电脑卡，是不是C盘满了"
- 想要安全地清理缓存、临时文件、关闭休眠文件来腾空间

> 需要清理**微信/QQ 缓存**或 **C 盘根卸载残留**？那是专业版插件 `windows-disk-doctor-pro`（单独上架、付费），安装后本基础版会在报告中标注并引导使用。

## 安全红线（必须严格遵守）
1. **只读分析优先**：任何删除前，先完成扫描并向用户展示报告。
2. **三级分类**（核对 `references/safety_classification.md`）：
   - 🟢 **绿（可清）**：用户/系统临时文件、包缓存(pip/npm)、缩略图缓存、浏览器缓存、Windows 日志/临时、传递优化缓存、回收站。删后系统自动重建，无碍。
   - 🟡 **黄（需确认）**：休眠文件 `hiberfil.sys`（关掉释放数 GB，但失去睡眠功能，可逆）、微信/QQ 聊天缓存与卸载残留（见专业版插件）。
   - 🔴 **红（禁删）**：WinSxS、Installer、pagefile.sys、swapfile.sys、System Volume Information、Boot/Recovery、Windows/Program Files/Users 系统核心。只能经官方 `Dism /Online /Cleanup-Image /StartComponentCleanup` 瘦身，手动删会崩。
3. **每次删除前列完整路径清单 + 每项预估大小 + 风险说明，等待用户逐条确认**。黄级必须显式确认；红级永不碰。
4. 跨环境稳健：检测 Windows 版本/管理员权限/微信实际路径，优雅降级，绝不假设特定机器布局（见 `references/environment_notes.md`）。

## 工作流
### 步骤 1：只读扫描
运行 `scripts/scan_disk.ps1`（无需管理员，只读）。默认扫描 C 盘；可用 `-Drive D` 等参数扫描其他盘（多盘支持，Phase 2 新增）。输出该盘总容量、可用空间、顶级目录占用与三级预分类，并探测微信/QQ 数据真实位置（避免误判"微信占 C 盘"）。当 C 盘可用空间 < 10% 时会输出 `RESCUE_NEEDED`（供急救模式）。

### 步骤 2：生成报告
用 `assets/report_template.html` 作为骨架，把扫描数据填充成可视化报告，向用户展示空间去向与清理建议（绿/黄/红三栏）。运行 `scripts/build_report.ps1 -ScanFile <扫描输出> -GreenFile <绿级清单>`，默认报告输出到用户桌面。

### 步骤 2.5：大文件 / 大目录排查（可选，黄级建议）
若用户想了解"到底是什么占了空间"，运行 `scripts/analyze_large_items.ps1`（默认扫描 `C:\Users`，可 `-Scope` 指定其他目录）。输出大文件 TOP50 与大目录 TOP20（只报告，绝不自动删除）；红区（系统核心、pagefile 等）已自动排除。把结果作为建议展示给用户，由其自行决定迁移或删除。

### 步骤 3：与用户确认
按绿/黄/红向用户说明，询问要清理哪些。**黄级必须显式确认**；红级主动告知用户不要手动处理。

### 步骤 4：执行清理（每个脚本执行前再次列清单确认）
- 绿级：`scripts/clean_green.ps1`（先无参 dry-run 列出，确认后加 `-Execute`）
- 绿级（浏览器缓存）：`scripts/clean_browser_cache.ps1`（Chrome/Edge/Firefox 的 User Data\Cache 等；建议先关浏览器，确认后加 `-Execute`）
- 绿级（Windows Update 下载缓存，需管理员）：`scripts/clean_windows_update_cache.ps1`（停 `wuauserv` → 清内部 → 重启；确认后加 `-Execute`）
- 关休眠：`scripts/disable_hibernation.ps1`（黄级，确认后加 `-Execute`；可逆，恢复用 `powercfg /h on`）

### 步骤 5：验证
报告 C 盘可用空间前后变化，确认释放量。

## 脚本依赖
- 要求：Windows + PowerShell 5.1+。
- `scripts/lib_disk.ps1` 为公共库，其他脚本在开头 dot-source 加载。
- 删除统一走 `Remove-FileSafe` / `Remove-DirTreeSafe`（用 `[System.IO.File]::Delete` 绕过部分环境对 `Remove-Item` 的静默拦截）。
- 取目录大小走 `Get-DirBytesRobocopy`（纯 .NET 枚举，编码安全，无中文 GBK 坑）。
- 脚本输出字符串一律 ASCII（结构化 token 如 `GREEN|`/`BCACHE|`/`WU_CACHE|`/`LARGE_FILE|`/`LARGE_DIR|`/`RESCUE_NEEDED`/`DRIVE_SCAN`/`EXECUTED|`），中文说明放本 SKILL.md 与 HTML 报告。
- 脚本清单（免费基础版，Phase 2 已含全部）：`scan_disk.ps1`（多盘只读扫描）、`clean_green.ps1`（绿级缓存/临时/日志/回收站）、`clean_browser_cache.ps1`（浏览器缓存）、`clean_windows_update_cache.ps1`（Win Update 缓存，需管理员）、`analyze_large_items.ps1`（大文件/大目录排查）、`disable_hibernation.ps1`（关休眠）、`build_report.ps1`（生成 HTML 报告）、`lib_disk.ps1`（公共库）。

## 版本
- **v1.2.0（2026-10-14）**：Phase 2 功能扩展——`scan_disk.ps1` 支持多盘（`-Drive` 参数 + `RESCUE_NEEDED` 急救标记）；新增 `clean_browser_cache.ps1`（Chrome/Edge/Firefox 缓存，绿级）、`clean_windows_update_cache.ps1`（Windows Update 下载缓存，绿级·需管理员）、`analyze_large_items.ps1`（大文件 TOP50/大目录 TOP20 排查，黄级建议只报告不删）。
- **v1.1.0（2026-10-14）**：目录大小统计改为并行+超时（robocopy 快速路径 + runspace 兜底）；删除默认送回收站可恢复，新增 `-Permanent` 硬删开关与删除日志；中英文描述统一。
- **v1.0.0（2026-09-23 首次以 windows-disk-doctor 命名上架）**
- 免费基础版包含：scan_disk + clean_green + disable_hibernation + HTML 报告 + 微信/QQ 路径探测。
- 专业版（付费插件 `windows-disk-doctor-pro`）：微信/QQ 缓存清理、卸载残留清理。
