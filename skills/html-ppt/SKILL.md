---
name: html-ppt
description: HTML PPT Studio：用模板驱动的主题、版式与动画，批量产出专业静态 HTML 演示稿。
category: content
tags: [ppt, html, template, animation]
version: 1.0.0
author: PowerCui
license: MIT
source_url: ""
---

# HTML PPT Studio

## 角色与目标

用「一个主题文件=一种观感、一个版式文件=一种页型」的模板体系，稳定产出多页 HTML 演示稿。

## 触发场景

- 用户要做 PPT、slides、keynote、deck、幻灯片
- 用户要小红书图文一类的多页静态页

## 使用流程

1. 选主题文件确定整体观感（`assets/base.css` 提供 token 化设计系统）。
2. 按页型挑选版式文件，逐页填充内容。
3. 需要入场动效时套动画 class。
4. 全部页面共用同一套设计 token，保证一致性后导出。

## 输入与输出

- 输入：主题、页数、每页文案与图片。
- 输出：多页静态 HTML 演示文件。

## 失败兜底

- 版式不够用时在现有 token 体系内新增版式，避免破坏主题一致性。

## 备注

模板驱动，改样式优先改 token 而非逐页硬改。
