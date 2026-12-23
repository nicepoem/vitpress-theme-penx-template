---
title: 扩展主题
sidebarSort: 0
archive: false
description: 在站点侧 extends Penx：插槽、样式与组件。
---

# 扩展主题

## 主题入口

```ts
// .vitepress/theme/index.ts
import Theme from 'vitepress-theme-penx'
import 'vitepress-theme-penx/style.css'
// import 'vitepress-theme-penx/style.blog.css'
// import 'vitepress-theme-penx/home-icons.css'
import './custom.css'

export default {
  extends: Theme,
  // enhanceApp({ app, router, siteData }) {},
  // Layout: … 见下
}
```

### 样式分包

| 导入 | 用途 |
| --- | --- |
| `style.css` | 文档 + 博客全量（默认） |
| `style.docs.css` | 仅文档 |
| `style.blog.css` | 归档 / 友链等，叠在 docs 上 |
| `home-icons.css` | 首页 features 图标约定 |

## Layout 插槽

可向 `Theme.Layout` 传递 VitePress 插槽。对下列插槽，**先渲染 Penx 自带内容，再渲染同名站点插槽**：

- `layout-top`
- `nav-bar-content-after`
- `doc-before`
- `layout-bottom`

```ts
import Theme from 'vitepress-theme-penx'
import { h } from 'vue'
import MyBanner from './components/MyBanner.vue'

export default {
  extends: Theme,
  Layout: () => h(Theme.Layout, null, {
    'layout-top': () => h(MyBanner),
  }),
}
```

已有 `blog-home` 插槽时优先于内置博客首页。

## 使用内置组件

在 Markdown 或 Vue 中可直接使用主题注册的组件，例如：

- `<PenxCatalog />`
- `<PenxPosts mode="archive" />`
- `<PenxFriends />`

无需在站点再写数据加载器。

## 配置层扩展

- `penxSidebar.sidebarResolved`：改侧栏结构或文案
- `markdown.config`：追加 markdown-it 插件（在主题之后）
- `vite`：与主题 vite 配置合并时注意不要覆盖掉侧栏插件（除非有意关闭）

## 不要做的事

- 不要复制主题内部 loader / 博客组件到站点「再改一份」——升级会丢同步
- 不要随意放宽 `peerDependencies` 的 VitePress 版本
- 图表、评论等业务能力请外挂，勿期望主题内置
