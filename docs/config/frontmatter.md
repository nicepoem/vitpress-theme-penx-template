---
title: Frontmatter
sidebarSort: 8
archive: false
description: 单页 frontmatter 字段速查。
---

# Frontmatter

## 通用

| 字段 | 说明 |
| --- | --- |
| `title` | 标题（侧栏 / 卡片 / SEO） |
| `description` | 摘要与 SEO；缺省截取正文 |
| `author` | 覆盖全局作者 |
| `date` | 创建日期（博客排序、JSON-LD） |
| `tags` | 标签数组或字符串 |
| `categories` | 分类 |
| `cover` | 封面图（博客与 og:image）；未写时用正文首图，再无则占位图 |
| `keywords` | 搜索同义词 |
| `draft` | `true` 排除列表，默认不构建 |
| `search` | `false` 退出本地搜索 |
| `sidebar` | `false` 不进侧栏 |
| `aside` | `false` 关闭右侧大纲 |
| `layout` | `doc`（默认）/ `home` / `page` |
| `pageClass` | 页面根 class（归档/友链等） |
| `footer` | `false` 关闭页脚 |

## Penx 专用

| 字段 | 说明 |
| --- | --- |
| `archive` | `false` 不进归档；`page` 默认不收录，可 `true` 强制 |
| `catalog` | `true` 目录首页追加卡片 |
| `catalogItem` | `false` 本页不出现在上级目录卡片 |
| `articleMeta` / `article` | `false` 关闭本页文章元信息 |
| `breadcrumb` | `false` 关闭本页面包屑 |
| `breadcrumbTitle` | 覆盖面包屑末项文案 |
| `readingMemory` | `false` 关闭本页进度 |
| `sidebarSort` | 侧栏与目录卡片排序（可为 `0`） |
| `jsonLd` | `false` 关闭本页 BlogPosting |
| `views` | 数字；轮播 popular 回退用 |

## 目录首页示例

```yaml
---
title: 指南
catalog: true
archive: false
articleMeta: false
aside: false
---
```

## 归档页示例

```yaml
---
title: 文章归档
layout: page
archive: false
sidebar: false
aside: false
pageClass: penx-archive-page
---
```

## 博客文章示例

在空 Markdown 中输入 `penxpost` 可插入带当天日期的脚手架（见仓库 `.vscode/penx.code-snippets`）。`description`、`cover` 可省略，主题会分别回退到正文摘要与首图。

```yaml
---
date: 2026-03-15
categories: [随笔]
tags: [旅行, 摄影]
description: 短摘要。
sidebar: false
---
```
