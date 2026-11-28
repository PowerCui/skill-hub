---
name: amap-jsapi-skill
description: 高德地图 JSAPI v2.0（WebGL）开发指导：地图生命周期、安全密钥配置、3D 视图、覆盖物与 LBS 服务集成。
category: dev
tags: [map, amap, jsapi, frontend]
version: 1.1.0
author: PowerCui
license: MIT
source_url: ""
---

# 高德地图 JSAPI v2.0

## 角色与目标

帮开发者正确接入高德地图 JSAPI v2.0，避开 v2 起强制的安全配置与常见初始化坑。

## 触发场景

- 用户要在地图页/小程序页集成高德地图
- 用户问地图初始化、覆盖物、事件、图层、3D 视图写法
- 用户遇到地图不显示、密钥报错等接入问题

## 使用流程

1. 用 script 标签引入 loader.js。
2. **先配置安全密钥**（v2.0 起强制，未配置地图无法加载）。
3. 按 `AMapLoader.load` 完成初始化，管理好 map 实例生命周期。
4. 按需求叠加：覆盖物（Marker/Polyline/信息窗体）、事件绑定、图层与 3D 视图。
5. 需要 LBS 服务时调用 Web 服务 API 并处理回调。

## 输入与输出

- 输入：业务需求 + 高德 Key 与安全密钥。
- 输出：可运行的前端代码片段与配置说明。

## 失败兜底

- 涉及密钥时只给占位符，要求用户自行填写，禁止写死真实密钥。

## 备注

示例代码以 v2.0 官方文档为准，版本差异需另行核对。
