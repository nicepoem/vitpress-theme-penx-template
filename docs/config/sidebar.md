---
title: 自动侧栏
sidebarSort: 4
archive: false
description: penxSidebar 选项、排序与目录标题约定。
---

# 自动侧栏

`definePenxConfig` 默认按 `srcDir` 目录树生成侧栏。手写 `themeConfig.sidebar` 或设置 `penxSidebar: false` 时停用。

## 常用选项

```ts
penxSidebar: {
  collapsed: false,
  // collapsed: (path, text) => path.includes('archive'),
  ignoreList: [],
  ignoreIndexMd: false,
  sort: true,
  titleFormMd: true,
  sortNumFromFileName: true,
  fileIndexPrefix: false,
  collatorLocale: 'zh-CN',
  restart: false, // 增删 md 时重启 dev server
  sidebarResolved(data) {
    // 改写分组显示名等
    return data
  },
}
```

| 字段 | 说明 |
| --- | --- |
| `type` | `'array' \| 'object'` 输出形态 |
| `path` / `localeRootDir` | 扫描根 |
| `ignoreList` | 忽略路径（字符串或正则） |
| `ignoreIndexMd` | 是否忽略各目录 index |
| `scannerRootMd` | 是否扫描根层 md |
| `rootTitle` | 根分组标题 |
| `initItems` / `initItemsText` | 初始化分组行为 |
| `collapsed` | 布尔或按路径函数 |
| `fileIndexPrefix` | 是否保留文件名序号前缀显示 |
| `titleFormMd` | 标题取自 md |
| `sort` / `defaultSortNum` / `sortNumFromFileName` | 排序 |
| `indexSeparator` | 文件名序号分隔 |
| `prefixTransform` / `suffixTransform` | 标题变换 |
| `sidebarResolved` / `sidebarItemsResolved` | 生成后钩子 |
| `beforeCreateSidebarItems` | 文件名列表预处理 |
| `resolveRule` | `'filePath' \| 'rewrites'` |
| `collatorLocale` | 排序 locale |

## 标题与排序约定

文章显示名优先级：

1. frontmatter `title`
2. 一级标题
3. 文件名

排序：`sidebarSort`（可为 `0`）优先于文件名序号；同序号全部保留。目录标题可由该目录 `index.md` 提供。

## 单页控制

| frontmatter | 效果 |
| --- | --- |
| `sidebar: false` | 隐藏本页侧栏入口 |
| `draft: true` | 排除（且默认不构建） |

动态路由请改用手写侧栏。

## 面包屑 labels

侧栏显示名与面包屑目录名常用同一张表，本模板在 `config.ts` 的 `labelsByDirectory` 中维护，并同时传给 `penxSidebar.sidebarResolved` 与 `breadcrumb.labels`。
