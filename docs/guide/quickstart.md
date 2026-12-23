---
title: 快速开始
sidebarSort: 1
archive: false
description: 用模板或自建站点，几分钟接入 Penx。
---

# 快速开始

最快路径：克隆官方模板，改域名与标题后即可预览。

## 方式一：使用模板（推荐）

```bash
git clone https://github.com/zhao-hui-hui/vitpress-theme-penx-template.git my-site
cd my-site
pnpm install
pnpm docs:dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:5173`）。

模板已包含：

- `.vitepress/config.ts`：`definePenxConfig` 组装入口（`srcDir: 'docs'`）
- `.vitepress/theme/index.ts`：`extends Theme` + 样式入口
- 文档首页、博客首页、归档 / 标签 / 分类 / 友链页面
- 本站「指南 / 配置 / 开发」说明文档

## 方式二：在现有 VitePress 站点接入

### 1. 安装

```bash
pnpm add -D vitepress@2.0.0-alpha.21 vitepress-theme-penx
```

VitePress 版本需与主题 `peerDependencies` 一致，避免 API 漂移。

### 2. 配置

```ts
// .vitepress/config.ts
import { definePenxConfig } from 'vitepress-theme-penx/config'

export default definePenxConfig({
  srcDir: 'docs',
  title: '我的站点',
  description: '基于 Penx 的文档与博客',
  themeConfig: {
    // 见「配置」章节
  },
})
```

### 3. 主题入口

```ts
// .vitepress/theme/index.ts
import Theme from 'vitepress-theme-penx'
import 'vitepress-theme-penx/style.css'
// 需要博客首页/归档/友链时再引入：
import 'vitepress-theme-penx/style.blog.css'

export default { extends: Theme }
```

仅文档站可省略 `style.blog.css`，减小打包体积。

### 4. 启动

```bash
pnpm docs:dev
# 或（本模板根目录为 VitePress 根，srcDir 指向 docs）
npx vitepress dev
```

## 最小 themeConfig 示例

```ts
themeConfig: {
  nav: [
    { text: '指南', link: '/guide/' },
    { text: '博客', link: '/blog' },
  ],
  socialLinks: [
    { icon: 'github', link: 'https://github.com/you/repo' },
  ],
  penx: {
    // 全部为默认开启时可省略；按需关闭某一项
  },
  penxBlog: {
    name: '站点名',
    bio: '一句话介绍',
    avatar: '/avatar.png',
  },
}
```

## 推荐页面

| 路径（相对 `docs/`） | 作用 | frontmatter 提示 |
| --- | --- | --- |
| `index.md` | 文档首页 | `layout: home` + `hero` / `features` |
| （内置） | 博客首页 | 配置 `penxBlog`；顶栏可切换 |
| `page/archive.md` | 归档 | `layout: page`、`pageClass: penx-archive-page` |
| `page/tags.md` | 标签 | 同上 + `<PenxPosts mode="tags" />` |
| `page/categories.md` | 分类 | 同上 + `mode="categories"` |
| `page/friends.md` | 友链 | `pageClass: penx-friends-page` + `<PenxFriends />` |

完整字段见 [配置 · Frontmatter](/config/frontmatter)。

## 下一步

- [安装与升级](./install)
- [博客使用](./blog)
- [配置总览](/config/)
