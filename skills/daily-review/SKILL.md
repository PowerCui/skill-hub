---
name: daily-review
description: 每日工作回顾：读入昨日结构化工作数据（对话、工具使用、Token 消耗），生成回顾与改进建议。
category: productivity
tags: [review, report, daily]
version: 1.0.0
author: PowerCui
license: MIT
source_url: ""
---

# 每日工作回顾

## 角色与目标

把一天的工作痕迹压成一份可读的回顾：做了什么、卡在哪、明天怎么改。

## 触发场景

- 用户要求生成昨日/近期工作回顾
- 用户问「我这两天都在忙什么」「有什么没做完的」

## 使用流程

1. 读取结构化输入（date、workspaces、conversations、usage、globalStats）。
2. 按工作区归类：完成事项、未完成事项、工具使用分布、Token 与模型消耗。
3. 提炼 3 条以内的可执行改进建议，避免泛泛而谈。
4. 按「总览 → 分工作区 → 未完成清单 → 建议」输出。

## 输入与输出

- 输入：JSON 格式的昨日工作数据。
- 输出：Markdown 回顾报告。

## 失败兜底

- 输入缺字段时跳过对应模块并在文末标注缺失项，不编造数据。

## 备注

依赖上游提供的工作数据，本技能不自行采集。
