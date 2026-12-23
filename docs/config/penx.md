---
title: 功能开关 penx
sidebarSort: 2
archive: false
description: themeConfig.penx 文档增强开关说明。
---

# 功能开关 penx

写在 `themeConfig.penx`。**未列出的项保持主题默认（多为开启）**；设为 `false` 关闭。

```ts
themeConfig: {
  penx: {
    readingMemory: true,
    mediumZoom: true,
    customScrollbar: true,
    backToTop: true,
    sidebarCollapse: true,
    themeEnhance: true,
    codeChrome: 'mac', // 或 'minimal'
  },
}
```

## 字段说明

| 字段 | 默认 | 说明 |
| --- | --- | --- |
| `readingMemory` | `true` | 长文阅读进度；带锚点链接优先定位章节 |
| `mediumZoom` | `true` | 正文可预览图点击放大；无图时不加载 |
| `customScrollbar` | `true` | CSS 自定义滚动条（随平台略有差异） |
| `backToTop` | `true` | 返回顶部 |
| `sidebarCollapse` | `true` | 记住侧栏分组折叠状态 |
| `themeEnhance` | `true` | 布局宽度 / 主题色 / 文档·博客首页切换面板 |
| `codeChrome` | `'mac'` | `'mac'` 红黄绿圆点；`'minimal'` 无装饰 |

面包屑与文章元信息不在此对象，见 [文章与面包屑](./article)。

## 单页覆盖

- 关闭本页阅读记忆：frontmatter `readingMemory: false`
- 关闭面包屑 / 文章信息：见 Frontmatter 文档
