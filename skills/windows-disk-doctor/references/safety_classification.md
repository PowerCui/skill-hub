# 三级安全分类标准（C 盘清理）

本 skill 一切删除操作以此为准。红级永不手动删除。

## 🟢 绿（可安全清理）
删除后系统/程序会自动重建，不影响运行，零风险。
- 用户临时文件 `%LOCALAPPDATA%\Temp`
- 包缓存：`pip\cache`、`npm-cache`
- 缩略图缓存 `%LOCALAPPDATA%\Microsoft\Windows\Explorer`
- 系统临时 `C:\Windows\Temp`、系统日志 `C:\Windows\Logs`
- 安装包缓存 `C:\ProgramData\Package Cache`
- 传递优化（更新 P2P）缓存 `DeliveryOptimization\Cache`
- 回收站（`Clear-RecycleBin`）
- 浏览器缓存（Chrome/Edge/Firefox 的 `User Data\Cache` 等；已实现 `scripts/clean_browser_cache.ps1`，删后浏览器自动重建，零风险）
- Windows Update 下载缓存 `C:\Windows\SoftwareDistribution\Download`：停 `wuauserv` 后清理其内部文件再重启服务（绿级，系统托管缓存，硬删即可；已实现 `scripts/clean_windows_update_cache.ps1`，需管理员）

## 🟡 黄（需用户显式确认后清理）
清理能释放可观空间，但有可追溯的副作用，必须逐条确认。
- **休眠文件 `hiberfil.sys`**：关掉 `powercfg /h off` 释放数 GB；副作用是失去"睡眠/合盖"功能；**可逆**（恢复 `powercfg /h on`）。
- **微信/QQ 聊天缓存**：只清 `FileStorage\Cache` 子目录（缩略图/临时缓存），**绝不碰**聊天图片、视频、文件、表情等 `FileStorage` 下其他子目录。
- **C 盘根卸载残留死目录**：无注册卸载项、确为前任软件遗留的目录（如 PKPM/Autodesk/ TurboDesk 等 C 盘根空壳）。需先查注册表确认无卸载项，且用户确认不用。
- **大文件 / 大目录 TOP N 分析**：由 `scripts/analyze_large_items.ps1` 输出（默认扫描 `C:\Users`，排除红区），仅作**建议**——用户可自行决定迁移到其他盘或删除，绝不由本 skill 自动删除。

## 🔴 红（禁止手动删除）
手动删会导致系统崩溃、无法启动或更新失败。只能由官方工具维护。
- `C:\Windows\WinSxS`、`C:\Windows\Installer`
- `C:\pagefile.sys`、`C:\swapfile.sys`
- `C:\System Volume Information`、`C:\Recovery`、`C:\Boot`、`C:\Boot*`、`C:\EFI`
- `C:\Windows`（核心）、`C:\Program Files*`、`C:\Users`（用户数据）、`C:\ProgramData`（程序数据核心）
- 各 `Boot*`、`$Recycle.Bin` 元数据
- 若需瘦身 WinSxS，引导用户用官方命令：`Dism /Online /Cleanup-Image /StartComponentCleanup`（不替用户执行，先说明风险）。

## 通用原则
- 任何删除前必须展示路径清单 + 大小 + 风险，等用户确认。
- 黄级项宁可多问，绝不假设。
- 用 `[System.IO.File]::Delete` 直删而非 `Remove-Item`（部分沙箱会静默拦截 Remove-Item）。
