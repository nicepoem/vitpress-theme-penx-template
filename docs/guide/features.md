---
title: 功能一览
sidebarSort: 3
archive: false
description: Penx 能力地图：文档增强、博客、SEO 与运维。
---

# 功能一览

按场景速查。默认开启的文档能力可在 `themeConfig.penx` 中逐项关闭。

## 文档阅读

| 能力 | 默认 | 说明 |
| --- | --- | --- |
| 自动侧栏 | 开 | `penxSidebar`；手写 `sidebar` 或设 `false` 可停用 |
| 目录卡片 | 按页 | frontmatter `catalog: true` 或 `<PenxCatalog />` |
| 面包屑 | 开 | `themeConfig.breadcrumb` |
| 文章元信息 | 开 | 作者 / 日期 / 字数 / 阅读时长 |
| 阅读进度记忆 | 开 | `penx.readingMemory` |
| 图片放大 | 开 | `penx.mediumZoom`（正文非链接图） |
| 返回顶部 | 开 | `penx.backToTop` |
| 侧栏折叠记忆 | 开 | `penx.sidebarCollapse` |
| 主题增强面板 | 开 | 布局宽度、主题色、文档/博客首页切换 |
| 代码块装饰 | Mac 圆点 | `penx.codeChrome: 'minimal'` 为企业风 |
| 本地搜索 | 开 | 中文文案；可改 Algolia |

## 博客与索引页

| 能力 | 启用方式 |
| --- | --- |
| 博客首页 | `themeConfig.penxBlog: { … }` |
| 归档 / 标签 / 分类 | 页面内 `<PenxPosts mode="…" />` |
| 友链 | `penxFriends` + `<PenxFriends />` |
| RSS | `penxBlog.rss` + `penxHostname` |
| JSON-LD | 有 hostname 时默认开；可关 |

## Markdown 增强

- 容器标题中文默认（info / tip / warning 等）
- 时间轴容器 `::: timeline`
- 公式（`markdown.math`，主题已带 `markdown-it-mathjax3`）
- 代码组图标（group-icons）
- 任务列表（VitePress 内置）

详见 [Markdown 增强](./markdown)。

## SEO 与构建

| 能力 | 说明 |
| --- | --- |
| 草稿排除 | `draft: true` 默认不进构建（`penxExcludeDrafts`） |
| sitemap / canonical / OG | 配置 `penxHostname` 或 `sitemap.hostname` |
| 可选访问统计 | `penxBlog.trafficUrl` + `penx-traffic` CLI |

## 企业站建议

```ts
themeConfig: {
  penx: { codeChrome: 'minimal' },
  penxBlog: {
    // 不需要博客首页时可省略整个 penxBlog
    showCalendar: false,
    showSiteInfo: false,
    profileAvatar: 'none',
  },
}
```

仅文档站主题入口只引入 `style.css`（或 `style.docs.css`），不必引入 `style.blog.css`。
