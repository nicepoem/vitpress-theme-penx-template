---
title: 配置总览
sidebarSort: 0
archive: false
description: Penx 配置入口、合并规则与模板推荐拆分。
---

# 配置总览

## 两个入口

| 文件 | 职责 |
| --- | --- |
| `.vitepress/config.ts` | `definePenxConfig(...)`：Node 侧站点配置 |
| `.vitepress/theme/index.ts` | `extends` Penx 主题 + CSS |

客户端主题配置都写在 `themeConfig`；侧栏 / 搜索 / Markdown / hostname 等写在 `definePenxConfig` 顶层或由其注入。

## 合并顺序（简要）

1. 主题内置 markdown、vite（侧栏、group-icons）、本地搜索默认
2. 你的 `definePenxConfig` 参数覆盖同名字段
3. 若传入 `themeConfig.sidebar` 或 `penxSidebar: false`，自动侧栏停用
4. 站点 `markdown.config` 在主题插件之后执行

## 本模板拆分

```
.vitepress/
  config.ts          # 组装入口
  config/
    site.ts          # title、srcDir、cleanUrls…
    nav.ts
    blog.ts          # penxBlog
    article.ts       # author、articleMeta
    footer.ts
    friends.ts
    labels.ts        # VitePress 中文 UI
  theme/
    index.ts
```

业务站点可按同样方式拆分，不必一次堆进单文件。

## 类型

```ts
import type {
  PenxConfig,
  PenxThemeConfig,
  PenxBlogOptions,
  PenxFeatures,
  PenxLocaleMessages,
  SidebarOption,
} from 'vitepress-theme-penx/config'
```

`themeConfig` 在类型上是 `PenxThemeConfig`（扩展默认主题）。
