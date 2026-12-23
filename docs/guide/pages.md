---
title: 站点页面
sidebarSort: 5
archive: false
description: 首页、归档、标签、分类、友链、关于与时间轴写法。
---

# 站点页面

Penx 提供组件与样式约定；具体路由与文案由站点 Markdown 决定。本模板将专用页放在 `docs/page/`。

## 文档首页

`docs/index.md`，`layout: home`，使用 VitePress `hero` / `features`。可选引入：

```ts
import 'vitepress-theme-penx/home-icons.css'
```

并在 features 的 `icon` 中使用 `penx-home-icon` 的 `data-icon` 约定。

## 博客首页

启用 `penxBlog` 后，顶栏「首页风格」可切到博客。无需单独 Markdown 路由时，内置首页即可。若自建页面，使用：

```yaml
layout: page
pageClass: penx-blog-home
```

并优先用主题插槽或内置组件，避免复制数据加载器。

## 归档 · 标签 · 分类

| 文件 | 组件 |
| --- | --- |
| `page/archive.md` | `<PenxPosts mode="archive" />` |
| `page/tags.md` | `<PenxPosts mode="tags" />` |
| `page/categories.md` | `<PenxPosts mode="categories" />` |

共同 frontmatter 建议：

```yaml
layout: page
archive: false
sidebar: false
aside: false
pageClass: penx-archive-page
```

在 `penxBlog.links` 中填入实际路径，侧栏快捷入口才会正确。

## 友链

```yaml
# page/friends.md
layout: page
archive: false
sidebar: false
aside: false
pageClass: penx-friends-page
```

```md
<PenxFriends />
```

列表写在配置：

```ts
// .vitepress/config/friends.ts
export const penxFriends = [
  { name: '示例', link: 'https://example.com', avatar: '/logo.png', desc: '简介' },
]
```

## 关于页

普通 Markdown 即可；需要全宽时可 `layout: page`。建议 `archive: false`，避免进入博客流。

## 时间轴

见本站 [时间轴](/page/timeline)。语法：

```md
::: timeline 2026-03-16
- 事件说明
:::
```

## 404

主题已中文化 VitePress 404 文案，可在 `themeConfig.notFound` 覆盖（本模板见 `config/labels.ts`）。
