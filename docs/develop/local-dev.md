---
title: 本地联调
sidebarSort: 1
archive: false
description: 主题包与模板并排开发、预览与验证。
---

# 本地联调

本模板默认通过 `file:../vitepress-theme-penx` 依赖本地主题，并用 `.vitepress/node/preview.ts` 在开发态做别名与版本展示。

## 推荐目录布局

```
parent/
  vitepress-theme-penx/     # 主题源码
  vitpress-theme-penx-template/  # 本站
```

```bash
# 主题仓库
cd ../vitepress-theme-penx
pnpm install

# 模板仓库
cd ../vitpress-theme-penx-template
pnpm install
pnpm docs:dev
```

修改主题 `src/` 后，Vite 会热更新客户端；改 `config/`（Node）通常需重启 `docs:dev`。

## 无 preview 辅助时

```bash
# 主题
pnpm link --global

# 站点
pnpm link --global vitepress-theme-penx
```

或在站点 `package.json`：

```json
"vitepress-theme-penx": "file:../vitepress-theme-penx"
```

## 验证命令

主题仓库：

```bash
pnpm test
pnpm check:upstream   # 若有
```

模板仓库：

```bash
pnpm test
pnpm docs:build
pnpm docs:preview
```

重点手测：文档首页 / 博客首页切换、归档筛选、暗色模式、子路径 `base`（若使用）。

## 发布前切回 npm 包

```json
"vitepress-theme-penx": "^0.5.2"
```

并去掉仅本地有效的 vite alias，再执行 `pnpm install` 与完整构建。
