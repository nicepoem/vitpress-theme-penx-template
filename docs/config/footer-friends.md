---
title: 页脚与友链
sidebarSort: 6
archive: false
description: penxFooter 与 penxFriends 配置。
---

# 页脚与友链

## penxFooter

增强页脚（说明、链接、版权、备案、运行时长、徽章）。有配置对象即启用。

```ts
themeConfig: {
  penxFooter: {
    enabled: true,
    homeOnly: true, // 默认仅首页
    message: '基于 VitePress',
    links: [{ text: '关于', link: '/page/about' }],
    copyright: 'Copyright © 2026',
    icp: { text: '京ICP备xxxxxxxx号', link: 'https://beian.miit.gov.cn/' },
    police: { text: '京公网安备xxxxxxxx号', link: 'https://beian.mps.gov.cn/' },
    startDate: '2026-03-15',
    showRuntime: true,
    badges: [
      { alt: 'VitePress', src: 'https://img.shields.io/badge/VitePress-blue', href: 'https://vitepress.dev/' },
    ],
  },
  // 或 penxFooter: false
}
```

| 字段 | 说明 |
| --- | --- |
| `homeOnly` | 默认 `true`，仅首页显示增强页脚 |
| `message` | 支持简易 HTML 字符串 |
| `links` | 站内路径以 `/` 开头，适配 `base` / `cleanUrls` |
| `startDate` | `YYYY-MM-DD` 或可解析日期；用于运行时长 |
| `showRuntime` | 有 `startDate` 时默认显示 |

单页关闭：frontmatter `footer: false`。运行时长文案可用 `penxLocale.footer.runtime`（占位 `{days}` `{hours}` `{minutes}` `{seconds}`）。

## penxFriends

```ts
themeConfig: {
  penxFriends: [
    {
      name: '站点名',
      link: 'https://example.com',
      avatar: '/logo.png',
      desc: '一句话简介',
    },
  ],
}
```

友链页使用 `<PenxFriends />`，并设置 `pageClass: penx-friends-page`。详见 [指南 · 站点页面](/guide/pages)。
