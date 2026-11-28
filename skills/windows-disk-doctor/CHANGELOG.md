# 变更日志 / Changelog — Windows 磁盘清理医生（免费基础版）

## v1.2.0（2026-10-14）
- `scan_disk.ps1` 支持多盘扫描（`-Drive` 参数），C 盘可用空间 < 10% 时输出 `RESCUE_NEEDED` 供急救模式
- 新增 `clean_browser_cache.ps1`：清理 Chrome/Edge/Firefox 浏览器缓存（绿级，删后自动重建）
- 新增 `clean_windows_update_cache.ps1`：清理 Windows Update 下载缓存（绿级，停 `wuauserv`→清→重启，需管理员）
- 新增 `analyze_large_items.ps1`：大文件 TOP50 / 大目录 TOP20 排查（黄级建议，只报告不删，排除红区）

## v1.1.0（2026-10-14）
- 目录大小统计改为并行 + 超时保护（robocopy 快速路径 + runspace 兜底），解决微信 `FileStorage` 等大目录遍历卡死问题
- 删除默认送回收站（可恢复），新增 `-Permanent` 硬删开关与删除落盘日志
- 中英文描述统一，补充 `display_name` / `category` / `platforms` 上架元信息
- 探测微信/QQ 数据真实路径，避免误判「微信占 C 盘」

## v1.0.0（2026-09-23）
- 首次以 `windows-disk-doctor` 命名发布
- 只读扫描 + 三级安全分级（绿=可清 / 黄=需确认 / 红=禁碰）可视化 HTML 报告
- 绿级清理：系统/用户临时文件、包缓存、缩略图缓存、回收站
- 关休眠（黄级，可逆，恢复用 `powercfg /h on`）
- 微信/QQ 数据路径探测，引导至专业版插件 `windows-disk-doctor-pro`（单独上架、付费）
