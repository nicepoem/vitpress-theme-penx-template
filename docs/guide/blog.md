---
title: 博客使用
sidebarSort: 4
archive: false
description: 启用博客首页、轮播、归档与文章字段约定。
---

# 博客使用

在 `themeConfig` 中设置 `penxBlog` 为对象即可启用内置博客。未写的字段使用主题默认值；仅需默认行为时可写 `penxBlog: {}`。

## 启用与首页风格

```ts
// .vitepress/config/blog.ts（本模板拆分写法）
export const blog = {
  defaultHome: 'blog', // 或 'docs'；访客切换写入 localStorage 并优先
  profileBio: '一句话介绍',
  links: {
    about: '/page/about',
    tags: '/page/tags',
    categories: '/page/categories',
  },
}
```

文章列表为左图右文单列：封面 / 标题 / 摘要 / 分类·作者·相对时间。

- 默认仍是文档首页；设 `defaultHome: 'blog'` 让 SSR / 首访直接显示博客
- 顶栏主题增强面板可在文档首页与博客首页间切换
- 站点已自定义 `blog-home` 插槽时，插槽优先于内置首页

## 新建博文脚手架

在 `docs/posts/` 新建 Markdown 后输入 `penxpost`（Cursor / VS Code 代码片段）即可插入 frontmatter：`date` 为当天，并带上 `categories` / `tags` / `description` / `sidebar: false`，用 Tab 依次填写。也可复制 `docs/posts/_template.md` 另存为新文件（模板带 `draft: true`，不会进列表或构建）。

可省略字段的主题回退：

- `description`：未写时截取正文首段
- `cover`：未写时用正文第一张图，再无则占位图
- `date` / `categories` / `tags`：未写则列表不显示对应信息（不会自动 invent）

## 文章如何进入列表

主题读取 Markdown 的 `date`、`categories`、`tags`、`cover`、`description`、`author`。

收录规则：

1. 普通文档默认进入归档 / 博客流
2. `layout: page` 默认不收录；需要时可设 `archive: true`
3. `archive: false` 不进入归档；可用 `penxBlog.include` 仅加入博客首页
4. `draft: true` 始终排除（且默认不构建 HTML）
5. 404 不进入列表

路径在 `include` / 轮播 / 分类覆盖中会统一去掉 `.html`、尾斜杠和 `/index`。

## 轮播与侧栏精选

```ts
showCarousel: true, // false 关闭整块精选区（轮播 + 右侧精选）
carousel: {
  mode: 'manual', // 或 'popular'
  interval: 5000,
  limit: 3,
  articles: ['/posts/spring-mountain', '/posts/night-beacon'],
  // viewsUrl: '/views.json', // popular 模式可选
},
sideArticles: ['/examples/markdown', '/examples/markdown-full'],
```

- `showCarousel: false`：不展示轮播与右侧精选
- `manual`：按 `articles` 顺序
- `popular`：按浏览量；无统计时回退 frontmatter `views` 或手动选文
- `sideArticles` 最多两篇，自动跳过与轮播重复的路径

## 封面

优先级：`penxBlog.covers[path]` → frontmatter `cover` → **正文第一张图** → 主题默认占位图。

```ts
covers: {
  // '/posts/xxx': '/images/cover.webp',
},
// 可选：替换默认占位图
// coverPlaceholder: '/images/empty-cover.svg',
```

正文图支持 Markdown `![](url)` 与 HTML `<img src>`（代码块内图片会忽略）。

## 侧栏装饰（可选）

| 字段 | 默认 | 说明 |
| --- | --- | --- |
| `showSiteInfo` | `false` | 运行天数、发文统计等 |
| `showCalendar` | `false` | 装饰日历 |
| `profileAvatar` | `'default'` | `'none'` 或图片路径 |
| `trafficUrl` | 空 | 同源 PV/UV 接口；纯静态请留空 |

演示站可显式打开日历与站点信息；企业站建议保持关闭。

## 归档 / 标签 / 分类页

本模板页面示例：

```md
---
layout: page
archive: false
sidebar: false
aside: false
pageClass: penx-archive-page
---

<PenxPosts mode="archive" />
```

`mode` 可选 `archive` | `tags` | `categories`。筛选参数 `?year=` / `?tag=` / `?category=` 客户端生效；分组超过 24 篇时分页。

## RSS 与结构化数据

```ts
definePenxConfig({
  penxHostname: 'https://docs.example.org',
  themeConfig: {
    penxBlog: {
      rss: true, // 或 { path: 'rss.xml', limit: 50 }
      jsonLd: true,
    },
  },
})
```

单页可设 `jsonLd: false` 关闭 JSON-LD。

## 访问统计（可选）

1. `trafficUrl: '/api/penx-traffic'`
2. 部署同域反代到 `penx-traffic` 进程（`pnpm traffic`）
3. 环境变量：`PENX_TRAFFIC_PORT` / `PENX_TRAFFIC_FILE` / `PENX_TRAFFIC_PATH`

开发环境可按 `base` 挂载内存计数。UV 依赖第一方 Cookie，换浏览器会重复计数。
