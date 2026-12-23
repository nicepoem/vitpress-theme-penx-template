---
title: 安装与升级
sidebarSort: 2
archive: false
description: 包管理器安装、版本对齐与升级注意点。
---

# 安装与升级

## 包管理器

```bash
# pnpm（推荐）
pnpm add -D vitepress@2.0.0-alpha.21 vitepress-theme-penx

# npm
npm i -D vitepress@2.0.0-alpha.21 vitepress-theme-penx

# yarn
yarn add -D vitepress@2.0.0-alpha.21 vitepress-theme-penx
```

主题通过 npm 分发包名：`vitepress-theme-penx`。

## 版本对齐

| 依赖 | 建议 |
| --- | --- |
| `vitepress` | 与主题 `peerDependencies` **精确一致** |
| `vitepress-theme-penx` | 跟随站点锁定；升级前阅读 CHANGELOG |
| Node | ≥ 18（与 VitePress 一致） |

不建议任意升级 VitePress alpha：主题按指定版本回归，跨小版本可能有未声明破坏。

## 从模板升级主题

模板仓库若用 `workspace:` / `file:` 链到本地主题，发布后改为：

```json
{
  "devDependencies": {
    "vitepress": "2.0.0-alpha.21",
    "vitepress-theme-penx": "^0.5.2"
  }
}
```

然后：

```bash
pnpm update vitepress-theme-penx
pnpm docs:build
```

## 本地联调未发布版本

主题包与站点分仓时，可用 pnpm workspace 或 `pnpm link`：

```bash
# 在主题仓库
pnpm build   # 若有构建产物要求
pnpm link --global

# 在站点仓库
pnpm link --global vitepress-theme-penx
```

更稳妥的方式见 [开发 · 本地联调](/develop/local-dev)。

## 升级检查清单

1. 对照 [CHANGELOG](https://github.com/zhao-hui-hui/vitepress-theme-penx/blob/main/CHANGELOG.md) 破坏性变更
2. 确认 `vitepress` 版本仍匹配 peer
3. 若新增 CSS 分包：文档站可只引 `style.css`；博客站补 `style.blog.css`
4. 跑一次 `pnpm docs:build`，检查首页 / 博客 / 归档 / 暗色模式
5. 自定义 `Layout` 插槽时，核对插槽名是否仍存在

## 卸载

```bash
pnpm remove vitepress-theme-penx
```

同时还原 `config.ts` / `theme/index.ts` 为 VitePress 默认写法，并删除对 Penx CSS 的引用。
