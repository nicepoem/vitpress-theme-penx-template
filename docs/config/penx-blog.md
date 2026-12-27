---
title: 博客 penxBlog
sidebarSort: 3
archive: false
description: themeConfig.penxBlog 全字段参考。
---

# 博客 penxBlog

设置 `themeConfig.penxBlog` 为对象即启用。用法场景见 [指南 · 博客使用](/guide/blog)。

## 字段一览

| 字段 | 类型 | 默认 / 说明 |
| --- | --- | --- |
| `defaultHome` | `'blog' \| 'docs'` | `'docs'`；无本地偏好时的首页 |
| `profileBio` | `string` | 侧栏简介 |
| `profileAvatar` | `'default' \| 'none' \| string` | 头像；默认内置插画 |
| `showSiteInfo` | `boolean` | `false`；运行天数等 |
| `showCalendar` | `boolean` | `false` |
| `showHotTags` | `boolean` | `false`；按引用次数展示热门标签 |
| `hotTagsLimit` | `number` | 默认 `12` |
| `postsPerPage` | `number` | 首页列表每页条数，默认 `10`；`0` 关闭分页 |
| `trafficUrl` | `string` | 同源统计接口；空则不请求 |
| `include` | `string[]` | 将 `archive: false` 的路径仅加入博客首页 |
| `categories` | `Record<string, string>` | 按路径覆盖**博客首页**分类 |
| `links` | `{ about?, tags?, categories? }` | 侧栏快捷链接 |
| `showCarousel` | `boolean` | `true`；关闭后隐藏左侧轮播与右侧精选整块 |
| `carousel` | 见下 | 轮播 |
| `sideArticles` | `string[]` | 右侧精选（最多 2，去重轮播） |
| `scenes` | `Record<path, 'train'\|'mountain'\|'beacon'>` | 无封面时的插画场景 |
| `covers` | `Record<path, string>` | 封面覆盖 |
| `coverPlaceholder` | `string` | 无封面且正文无图时的占位图；默认主题内置图 |
| `rss` | `boolean \| object` | 需 hostname |
| `jsonLd` | `boolean` | 默认 true（有 hostname 且启用博客时） |

## carousel

```ts
carousel: {
  mode: 'manual' | 'popular',
  interval: 5000,
  limit: 3,
  viewsUrl: '',
  articles: ['/posts/a', '/posts/b'],
}
```

## rss

```ts
rss: true
// 或
rss: {
  path: 'rss.xml',
  limit: 50,
  title: '频道标题',
  description: '频道简介',
}
```

## 与 hostname

RSS、OG、JSON-LD 依赖 `penxHostname` 或 `sitemap.hostname`。未配置域名时分享元数据与订阅文件不会完整生成。
