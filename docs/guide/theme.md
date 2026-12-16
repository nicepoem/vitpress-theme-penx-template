---
categories: [指南]
tags: [主题, Penx]
date: 2026-03-15
---

# 主题能力

本站使用 **[vitepress-theme-penx](https://github.com/nicepoem/vitepress-theme-penx)**（Penx）。

## 已集成

| 能力 | 说明 |
| --- | --- |
| 自动侧边栏 | 按目录扫描生成，支持序号排序 |
| 本地搜索 | VitePress 内置 minisearch，中文 UI（`themeConfig.search` 可覆盖） |
| 私密文章 | 登录门禁；见 [登录页](/page/login) · [私密示例](/examples/private) |
| 面包屑 + 文章信息 | 顶栏左侧路径，右侧作者 / 日期 / 字数等 |
| 代码组图标 | pnpm / npm / yarn / bun 等 |
| Infographic | AntV 信息图 |
| 文本装饰 | `==高亮==`、`++下划线++`、下标 / 上标 |
| 主题增强 | 主题色、布局模式；侧栏可折叠 |
| 返回顶部 | 滚动后右下角悬浮按钮，带阅读进度环 |
| 图片预览 | 点击正文图片放大（medium-zoom） |
| 时间轴 | `::: timeline` 语法，见 [时间轴](/page/timeline) |
| 归档 | 按年汇总文档列表，见 [归档](/page/archive) |
| 标签 / 分类 | 复用归档数据聚合浏览，见 [标签](/page/tags) · [分类](/page/categories) |
| 友链 | 配置 `penxFriends` 后由组件渲染，见 [友链](/page/friends) |
| 关于 | 站点介绍页，见 [关于](/page/about) |

语法演示见 [Markdown 示例](/examples/markdown) 与 [全量示例](/examples/markdown-full)。

## 主题入口

```ts
// .vitepress/theme/index.ts
import Theme from 'vitepress-theme-penx'
import 'vitepress-theme-penx/style.css'

export default {
  extends: Theme,
}
```

站点用 `definePenxConfig` 代替 VitePress 的 `defineConfig`。每一项的类型、默认值和示例见 [说明目录](/theme/00.catalog)：

- [侧边栏](/theme/04.sidebar)
- [搜索](/theme/05.search)
- [面包屑与文章信息](/theme/06.breadcrumb)
- [Markdown](/theme/07.markdown)
- [归档 / 标签 / 时间轴](/theme/08.pages)
- [布局与阅读](/theme/09.layout)
- [页脚与友链](/theme/11.friends-footer)
- [私密文章](/theme/12.private)

> [!WARNING]
> Penx 面向 VitePress `2.0.0-alpha.21`。布局模式与侧栏折叠依赖默认主题 DOM；升级 `vitepress` 或 Penx 后，请在本地做一次侧栏折叠、主题色切换与首页冒烟验证。
