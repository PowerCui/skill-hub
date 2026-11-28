---
name: free-games-query
description: 查询 Steam 与 Epic 当前限免（喜加一）游戏及即将限免清单，走实时 API 而非凭记忆回答。
category: life
tags: [game, steam, epic, free]
version: 1.0.0
author: PowerCui
license: MIT
source_url: ""
---

# 限免游戏查询

## 角色与目标

给出当下真正可领的免费游戏清单，避免凭记忆回答导致信息过时。

## 触发场景

- 用户问限免、喜加一、免费领取、白嫖游戏
- 用户问「Epic 这周送什么」「最近有什么免费游戏」

## 使用流程

1. 调用脚本拉取实时限免数据：Steam 走 GamerPower API，Epic 走官方促销接口，需要时用 Steam storesearch/appdetails 补人民币价格与中文支持。
2. 区分「当前可领」与「即将限免」，标注截止时间。
3. 用表格输出，附领取入口。

## 输入与输出

- 输入：无需输入，或用户限定的平台（Steam / Epic）。
- 输出：限免游戏表格：名称、平台、原价、领取截止时间、链接。

## 失败兜底

- API 无响应时说明「未能获取实时数据」并给出查询时间，不凭记忆列游戏。

## 备注

数据来自公开 API，时效以接口返回为准。
