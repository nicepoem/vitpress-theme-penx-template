---
title: definePenxConfig
sidebarSort: 1
archive: false
description: 顶层站点配置：hostname、侧栏、草稿排除与默认能力。
---

# definePenxConfig

```ts
import { definePenxConfig } from 'vitepress-theme-penx/config'

export default definePenxConfig({
  // VitePress UserConfig + Penx 扩展字段
})
```

## Penx 顶层字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `penxHostname` | `string` | 正式域名，用于 canonical、OG、sitemap、RSS |
| `penxSidebar` | `SidebarOption \| false` | 自动侧栏策略；`false` 关闭 |
| `penxExcludeDrafts` | `boolean` | 默认 `true`：`draft: true` 并入 `srcExclude` |

其余字段与 VitePress `UserConfig` 相同：`title`、`srcDir`、`base`、`markdown`、`vite`、`sitemap`、`themeConfig` 等。

## 最小示例

```ts
export default definePenxConfig({
  srcDir: 'docs',
  lang: 'zh-CN',
  title: 'My Site',
  description: '…',
  cleanUrls: true,
  lastUpdated: true,
  penxHostname: 'https://docs.example.org',
  penxSidebar: { collapsed: false },
  themeConfig: {
    nav: [/* … */],
    socialLinks: [/* … */],
  },
})
```

## markdown

只覆盖你传入的选项。常用：

```ts
markdown: {
  lineNumbers: false,
  math: true,
  // tasklist: false,
  config(md) {
    // 在主题插件之后执行
  },
}
```

## 搜索

默认本地搜索（中文）。覆盖或改用 Algolia：

```ts
themeConfig: {
  search: {
    provider: 'algolia',
    options: { /* DocSearch */ },
  },
}
```

也可用导出的 `createSearchOptions(locale)` 基于 locale 生成本地搜索默认值。

## sitemap

配置 `penxHostname` 或标准 `sitemap.hostname` 后，构建可产出站点地图与分享元数据。文章 `cover` → `og:image`；否则回退站点 `logo`。手写 `description` 优先，否则截取首段约 140 字。
