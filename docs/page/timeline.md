---
title: 时间轴
author: nicepoem
date: 2026-03-16
description: "使用 timeline 容器书写垂直时间轴，适合版本日志与项目演进。"
categories: [页面]
tags: [页面, Markdown]
icon: solar:calendar-bold-duotone
badge: 今日更新
archive: false
sidebar: false
aside: false
---

# 时间轴

使用 `::: timeline 时间标题` 书写垂直时间轴，中间可写任意 Markdown。

## Penx / VitPress 演进

::: timeline 2026-03-16
- 接入 **时间轴** Markdown 语法（`::: timeline`）
- 新增独立导航「页面」，本页为功能演示之一
:::

::: timeline 2026-03-15
- 增强页脚：备案号、公安备案、站点运行时长、技术徽章
- 首页技术栈徽章展示
- 自定义容器标题中文化（信息 / 提示 / 警告 / 危险 / 详情）
:::

::: timeline 2026-03
- 图片预览（medium-zoom）
- 返回顶部按钮（含阅读进度环）
- 面包屑 + 文章信息（作者 / 日期 / 字数）
- 侧栏折叠、主题色与布局模式
:::

::: timeline 起步
- 基于 VitePress 默认主题扩展为 **Penx**
- 自动侧栏、Infographic、中文界面
:::

## 写法

````md
::: timeline 2026-03-16
- 事件一
- 事件二，支持 **加粗**、[链接](/guide/)
:::

::: timeline 更早
任意 Markdown 内容
:::
````

> [!TIP]
> 时间标题写在 `timeline` 后面；多条 `::: timeline` 会按书写顺序排成一条轴。
