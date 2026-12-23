---
title: 贡献与发布
sidebarSort: 2
archive: false
description: 参与 Penx 开发的检查清单与版本节奏。
---

# 贡献与发布

主题源码仓库：[vitepress-theme-penx](https://github.com/nicepoem/vitepress-theme-penx)。详细约定见仓库 [CONTRIBUTING.md](https://github.com/nicepoem/vitepress-theme-penx/blob/main/CONTRIBUTING.md)。

## 环境

- Node.js ≥ 22.12
- pnpm 12.x（与仓库 `packageManager` 对齐）

```bash
pnpm install --frozen-lockfile
pnpm test
```

## 提交前自测清单（摘录）

- [ ] 文档首页与博客首页：`defaultHome: 'blog'` SSR / 首屏无双英雄闪烁
- [ ] 本地搜索文案；`penxLocale` 覆盖仍生效
- [ ] 归档 / 标签 / 分类筛选与分页
- [ ] 草稿 `draft: true` 不进构建（除非关闭 `penxExcludeDrafts`）
- [ ] 暗色模式与主题增强面板
- [ ] 仅 docs 样式入口与全量样式均可构建

## 版本策略（摘要）

- Penx **独立 semver**；`peerDependencies.vitepress` **精确钉死**已验证版本
- 升级 VitePress 需两边一起改，并跑主题测试套件
- 破坏性 DOM / 配置变更走 minor 或按 CHANGELOG 标明

## npm 发布注意

1. 登录 npm，OTP 在有效期内执行 `pnpm publish`
2. 核对 `npm view vitepress-theme-penx@version dist.shasum`
3. 打 GitHub Release / tag
4. **单独**给模板仓库提交依赖版本升级，验证 `pnpm install --frozen-lockfile`、`pnpm test`、`pnpm docs:build`

## 文档站（本仓库）

指南 / 配置 / 开发 Markdown 与主题能力同步更新：新开关补配置页，新组件补指南与 Frontmatter 表。导航在 `.vitepress/config/nav.ts`，目录中文名在 `config.ts` 的 `labelsByDirectory`。
