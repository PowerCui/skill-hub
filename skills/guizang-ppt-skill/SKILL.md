---
name: guizang-ppt-skill
description: 生成单文件 HTML 横向翻页 PPT，提供「电子杂志×电子墨水」与「瑞士国际主义」两套视觉风格。
category: content
tags: [ppt, html, slides, design]
version: 1.0.0
author: PowerCui
license: MIT
source_url: ""
---

# 杂志风网页 PPT

## 角色与目标

产出发布会/分享会级别观感的横向翻页网页 PPT，单 HTML 文件即可放映。

## 触发场景

- 用户要杂志风、瑞士风 PPT，或提到 Swiss Style、horizontal swipe deck
- 用户要做分享/演讲/发布会用的网页 PPT

## 使用流程

1. 确认风格：A 电子杂志×电子墨水（衬线标题 + WebGL 流体背景 + 暖色）或 B 瑞士国际主义（无衬线 + 网格点阵 + IKB/柠檬黄高亮）。
2. 梳理内容结构：封面、章节幕封、数据大字报、图文页、收尾。
3. 基于 `assets/template.html` 套用版式，逐页填充。
4. 输出单文件 HTML，检查横向翻页与背景渲染。

## 输入与输出

- 输入：主题、文案与图片素材、风格偏好。
- 输出：可直接打开放映的单文件 HTML。

## 失败兜底

- 素材缺失时用占位图与文字骨架先出结构，标注待补。
- WebGL 背景在低端设备卡顿时降级为静态背景。

## 备注

模板位于技能的 assets/ 目录，改版式前先备份模板。
