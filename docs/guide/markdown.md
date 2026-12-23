---
title: Markdown 增强
sidebarSort: 6
archive: false
description: 容器、时间轴、公式、目录卡片与草稿约定。
---

# Markdown 增强

`definePenxConfig` 会合并主题 Markdown 插件；站点的 `markdown.config(md)` 在主题插件之后执行。

## 容器

默认中文标题（可用 `penxLocale.container` 覆盖）：

```md
::: info
信息
:::

::: tip
提示
:::

::: warning
警告
:::

::: danger
危险
:::

::: details 点击展开
折叠内容
:::
```

## 时间轴

```md
::: timeline 2026-12-23
- 发布 Penx 文档站指南
- 同步配置与开发章节
:::
```

## 公式

在配置中开启（主题已依赖解析器）：

```ts
export default definePenxConfig({
  markdown: {
    math: true,
  },
})
```

行内 `$E=mc^2$`，块级：

```md
$$
\int_0^1 x^2 \, dx
$$
```

## 目录卡片

在目录 `index.md`：

```yaml
---
title: 指南
catalog: true
archive: false
articleMeta: false
---
```

或在正文插入一次：

```md
<PenxCatalog />
```

卡片列出当前层文章与含子 `index.md` 的子目录。单篇不想出现：`catalogItem: false`。

## 草稿

```yaml
---
draft: true
---
```

默认：不进侧栏 / 搜索 / 博客列表，且不生成公开 HTML（`penxExcludeDrafts: true`）。若只要列表隐藏仍构建：

```ts
definePenxConfig({
  penxExcludeDrafts: false,
})
```

## 搜索与索引

- 单页退出搜索：`search: false`
- 可用 `keywords` 增加同义词；`tags` / `categories` 会进入本地搜索索引

## 任务列表与代码组

任务列表为 VitePress 内置，`markdown.tasklist: false` 可关。代码组图标由主题 vite 插件注入，无需站点再配。

## 更多示例

本站 [Markdown](/examples/markdown) 与 [Markdown 全量](/examples/markdown-full) 可对照渲染效果。
