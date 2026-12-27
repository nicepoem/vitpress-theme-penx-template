---
title: 文案 penxLocale
sidebarSort: 7
archive: false
description: 覆盖主题中文默认 UI 文案；不替代 VitePress locales。
---

# 文案 penxLocale

主题默认中文 UI。用 `themeConfig.penxLocale` **局部覆盖**字符串与排序 locale。这**不**替代 VitePress `locales` 多语言路由。

```ts
themeConfig: {
  penxLocale: {
    collatorLocale: 'zh-CN',
    homeLabel: '首页',
    search: {
      buttonText: '搜索',
      noResultsText: '无结果',
      // …
    },
    container: {
      tipLabel: '提示',
      warningLabel: '注意',
      // …
    },
    codeCopy: {
      tooltipText: '复制',
      copiedText: '已复制',
    },
    blog: {
      latestArticles: '最新文章',
      pagerGoto: '前往',
      pagerTotal: '共 {n} 条',
      // …
    },
    archive: { title: '归档', all: '全部' },
    taxonomy: { tags: '标签', categories: '分类' },
    footer: { runtime: '已运行 {days} 天 {hours} 时 {minutes} 分 {seconds} 秒' },
    reading: { resume: '继续阅读', continue: '继续', dismiss: '关闭' },
    sidebar: { expand: '展开', collapse: '折叠' },
    themeEnhance: {
      blog: '博客',
      docs: '文档',
      layout: '布局',
      color: '主题色',
    },
  },
}
```

完整可选键见类型 `PenxLocaleMessages`（包导出）。未覆盖的键仍用主题内置中文。

VitePress 自带文案（外观切换、404、outline 等）仍通过默认主题字段配置，本模板见 `.vitepress/config/labels.ts`。
