# Penx Theme Template

VitePress + [Penx](https://github.com/nicepoem/vitepress-theme-penx) 主题模板案例。克隆后即可本地预览与二次开发；日常主要在 `docs/` 写 Markdown。

仓库：https://github.com/nicepoem/vitpress-theme-penx-template

## 快速开始

使用 Node.js 22.12 或更高版本，建议 Node.js 24 和 pnpm 12.11.2。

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
    .data/                      # 构建时收集归档、标签和分类
    examples/                   # 语法示例
    page/                       # 归档 / 标签 / 友链 / 关于等
    public/
  .vitepress/
    config.ts                   # 配置入口
    config/                     # 导航、社交、页脚等
    theme/index.ts              # 扩展 Penx 主题
  package.json
  pnpm-lock.yaml
  pnpm-workspace.yaml           # pnpm 安装权限与依赖兼容配置
```

新增文档：在 `docs` 下建文件夹或 `.md`，侧边栏会自动生成。导航 / 社交 / 页脚等改 `.vitepress/config/` 下对应文件。

## 命令

```bash
pnpm install
pnpm docs:dev      # 本地预览
pnpm docs:build    # 构建
pnpm docs:preview  # 预览构建产物
pnpm test          # 根目录和子目录两套站点回归
```

## 性能与功能开关

在[站点配置](./.vitepress/config.ts)的 `themeConfig.penx` 下调整图片预览、滚动条、返回顶部、侧栏折叠和主题增强。启用图片预览后，只有正文包含可预览图片的页面才会加载预览脚本。

新增或删除文章后，请同步更新首页按钮、导航和正文链接。`pnpm docs:build` 会检查 Markdown 死链。

## 单独使用主题包

模板通过 [npm](https://www.npmjs.com/package/vitepress-theme-penx) 安装 Penx。其他项目可安装相同版本组合。

```bash
pnpm add -D vitepress-theme-penx@0.4.1 vitepress@2.0.0-alpha.21 vue@3.5.47
```

升级前请核对[主题兼容矩阵](https://github.com/nicepoem/vitepress-theme-penx#兼容矩阵)。

## License

MIT

## 本地联调主题开发版

默认安装使用 npm 正式版。在本机的 .vitepress/penx.local 中写入主题源码目录（相对 .vitepress 的路径，例如 `../../vitepress-theme-penx`），在主题目录安装依赖后运行模板的 `pnpm docs:dev`。顶栏显示本地主题版本，首页“体验自动侧栏”可查看排序演示。这个本地路径文件由 Git 忽略。

联调时，组件和样式从主题 src 加载。修改已有的 config 下 TypeScript 文件或 package.json 会触发重新构建并重启服务。新增配置文件或安装新依赖后请重新启动预览。每次开发主题功能都在模板中同步更新对应示例，验证页面效果和生产构建。

临时使用正式版可在启动命令前设置环境变量 `PENX_STABLE=1`。移除本地路径文件并重启即可长期恢复正式版。模板依赖及锁文件保留 npm 正式版。
