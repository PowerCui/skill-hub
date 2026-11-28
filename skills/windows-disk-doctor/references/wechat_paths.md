# 微信 / QQ 缓存路径探测

微信和 QQ 的聊天数据默认在 C 盘，但很多机器因"迁移助手"（如 360 迁移）把"我的文档"重定向到了其他盘，数据实际不在 C 盘。清理前必须先探测真实位置，避免误判"微信占 C 盘"。

## 微信
- 注册表键：`HKCU:\Software\Tencent\WeChat` 的 `FileSavePath` 值指向数据根。
- 默认根：`%USERPROFILE%\Documents\WeChat Files`（每个微信号一个子目录）。
- 缓存位置：`<数据根>\<微信号>\FileStorage\Cache`（缩略图/临时缓存，**可清**）。
- **不可清**：`FileStorage\Image`、`FileStorage\Video`、`FileStorage\File`、`FileStorage\Emotion` 等（聊天图片/视频/文件/表情，用户资产）。
- 探测函数：`Find-WeChatDataRoot`（lib_disk.ps1）。

## QQ
- 默认根：`%USERPROFILE%\Documents\Tencent Files`（每个 QQ 号一个子目录）。
- 缓存：`FileStorage\Cache` 类似结构。
- 探测函数：`Find-QQDataRoot`（lib_disk.ps1）。

## 清理脚本行为
`clean_wechat_cache.ps1`：
1. 无参：探测根 → 列出每个账号的 `FileStorage\Cache` 大小（dry-run）。
2. `-Execute`：只删除各账号 `FileStorage\Cache` 目录树，不碰其他子目录。

## 风险提示
- 只清 Cache 子目录，聊天记录、图片、文件完整保留。
- 若微信正在运行，部分缓存文件被占用会跳过（无害），不影响整体清理。
- 清理后微信首次打开会重新生成缩略图缓存，属正常。
