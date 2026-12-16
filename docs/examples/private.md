---
title: 私密文章示例
author: nicepoem
date: 2026-03-16
description: 演示 Penx 文章级密码门禁
categories: [示例]
tags: [私密, 登录]
private: true
username: penx
password: penx
expire: 1d
---

# 私密文章示例

如果你能看到这段文字，说明已经登录成功。右下角可点「退出登录」重新上锁。

## 演示账号

| 作用域 | 用户名 | 密码 |
| --- | --- | --- |
| 本文（单文） | `penx` | `penx` |
| 全局 pages 兜底 | `penx` | `penx` |
| 领域 `guide` | `guide` | `guide` |

> [!WARNING]
> VitePress 是静态站点：凭证会进入前端产物，**仅防君子不防小人**。需要真正保密请接后端鉴权或不要发布敏感正文。

## 用法摘要

1. `themeConfig.penxPrivate.enabled: true`
2. 文章 frontmatter 设置 `private: true`
3. 配置 `username` / `password`（或 `loginInfo` / `realm` / 全局 `pages`）
4. 可选：`noscriptRedirect`、`autoExcludeSearch`、`showLogout`

完整说明见 [私密文章](/theme/12.private)。
