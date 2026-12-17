# Penx Theme Template

VitePress + [Penx](https://github.com/nicepoem/vitepress-theme-penx) 主题模板案例。克隆后即可本地预览与二次开发；日常主要在 `docs/` 写 Markdown。

仓库：https://github.com/nicepoem/vitpress-theme-penx-template

## 快速开始

```bash
git clone https://github.com/nicepoem/vitpress-theme-penx-template.git
cd vitpress-theme-penx-template
pnpm install
pnpm docs:dev
```

## 目录结构

```text
vitpress-theme-penx-template/
  docs/                         # 站点内容（你主要改这里）
    index.md
    guide/
    theme/                      # 主题能力说明
    examples/                   # 语法 / 私密示例
    page/                       # 归档 / 标签 / 友链 / 登录预览等
    public/
  .vitepress/
    config.ts                   # 配置入口
    config/                     # 导航、社交、页脚、私密等
    theme/index.ts              # 扩展 Penx 主题
  packages/vitepress-theme-penx # 主题源码（本模板 monorepo 内联）
  package.json
  pnpm-workspace.yaml
```

新增文档：在 `docs` 下建文件夹或 `.md`，侧边栏会自动生成。导航 / 社交 / 页脚等改 `.vitepress/config/` 下对应文件。

## 命令

```bash
pnpm install
pnpm docs:dev      # 本地预览
pnpm docs:build    # 构建
pnpm docs:preview  # 预览构建产物
```

## 单独使用主题包

若只要主题、不要本模板站点，可在任意 VitePress 项目中安装主题仓：

```bash
pnpm add -D vitepress@2.0.0-alpha.21 vue@3.5.47
pnpm add -D github:nicepoem/vitepress-theme-penx#v0.2.1
```

Penx 与 VitePress 须按兼容矩阵成对安装；维护者升级清单见 [`docs/theme/13.versioning.md`](./docs/theme/13.versioning.md)。主题说明见 [`packages/vitepress-theme-penx/README.md`](./packages/vitepress-theme-penx/README.md)。

## License

MIT
