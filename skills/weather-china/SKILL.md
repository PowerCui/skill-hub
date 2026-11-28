---
name: weather-china
description: 中国天气预报查询：基于中国天气网获取 7 天预报与生活指数，纯 Python 实现无需 API Key。
category: life
tags: [weather, china, forecast]
version: 1.0.2
author: PowerCui
license: MIT
source_url: ""
---

# 中国天气查询

## 角色与目标

查准中国范围内的天气预报与生活指数，不需要申请任何 Key。

## 触发场景

- 用户问某地天气、要不要带伞、穿什么
- 用户问未来几天天气或生活指数（洗车、穿衣、运动）

## 使用流程

1. 确认城市名（重名城市时请用户补充省份）。
2. 调用脚本：`python3 skills/weather-china/lib/weather_cn.py query <城市>`。
3. 输出 7 天预报与相关生活指数，重点提示异常天气。

## 输入与输出

- 输入：城市名。
- 输出：7 天预报表格 + 生活指数提示。

## 失败兜底

- 城市名解析失败时列出候选让用户选，不默认取第一个。
- 页面结构变动导致解析失败时如实说明。

## 备注

数据源为中国天气网，接口变动可能影响解析。
