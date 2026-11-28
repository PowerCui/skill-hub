---
name: baoyu-markdown-to-html
description: 把 Markdown 转成带样式的 HTML，内置微信公众号兼容主题，可直接粘贴进编辑器发布。
category: content
tags: [markdown, html, wechat, style]
version: 1.0.0
author: PowerCui
license: MIT
source_url: ""
---

# Markdown 转公众号 HTML

## 角色与目标

让 Markdown 文稿一键变成排版好看、在公众号里也不掉样式的 HTML。

## 触发场景

- 用户要把 Markdown 转成 HTML / 公众号可粘贴格式
- 用户要求给文章套主题样式

## 使用流程

1. 读取 Markdown 源文件，检查图片与代码块。
2. 选择主题（默认使用公众号兼容样式，内联 style 优先）。
3. 转换并处理：标题层级、代码高亮、图片居中、表格边框。
4. 输出单文件 HTML，供用户复制或预览。

## 输入与输出

- 输入：Markdown 文件路径或正文。
- 输出：内联样式的 HTML 文件。

## 失败兜底

- 图片为本地相对路径时提示需另行上传，避免公众号里裂图。

## 备注

公众号编辑器会过滤部分 CSS，需用内联样式保证兼容。
