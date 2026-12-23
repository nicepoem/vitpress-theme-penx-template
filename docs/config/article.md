---
title: 文章与面包屑
sidebarSort: 5
archive: false
description: author、articleMeta、breadcrumb 配置。
---

# 文章与面包屑

文章页 `doc-before`：左侧面包屑，右侧元信息。

## author

全局默认作者，可被页面 frontmatter 覆盖：

```ts
themeConfig: {
  author: { name: 'nicepoem', link: 'https://github.com/nicepoem' },
  // 或 author: 'nicepoem',
}
```

```yaml
---
author: nicepoem
# 或
# author:
#   name: nicepoem
#   link: https://…
---
```

## articleMeta

```ts
themeConfig: {
  articleMeta: {
    showInfo: true,
    showIcon: true,
    showAuthor: true,
    showCreateDate: true,
    showUpdateDate: false, // 需 lastUpdated: true
    showWordCount: true,
    showReadingTime: true,
    dateFormat: 'yyyy-MM-dd', // 或 'yyyy-MM-dd hh:mm:ss'
    timeZone: 'Asia/Shanghai',
    wordsPerMinute: 300,
  },
  // 或 articleMeta: false 全局关闭
}
```

字数：构建时统计标题、正文、链接文字与行内代码；汉字按字、英文按词；代码块与行号不计入阅读时长。

## breadcrumb

```ts
themeConfig: {
  breadcrumb: {
    enabled: true,
    labels: { examples: '示例', page: '站点' },
    showCurrentName: false,
    separator: '/',
    homeLabel: '首页',
  },
  // 或 breadcrumb: false
}
```

目录段会去掉 `01.` / `60.` 一类序号前缀。单页：`breadcrumb: false`；末项文案：`breadcrumbTitle`。
