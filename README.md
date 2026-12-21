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

## 全站访问统计

博客侧栏展示累计访问量（PV）和独立访客（UV）。每次加载或切换文档计一次 PV。UV 按浏览器的第一方 Cookie 去重，标记有效期为最近访问后一年。清除 Cookie、换设备或禁用 Cookie 会导致重复计数。统计仅覆盖运行了页面脚本的访问，未过滤自动化流量。

- `pnpm docs:dev` 使用内存计数，开发服务重启后清零。纯静态预览 `pnpm docs:preview` 不提供统计接口，数据不可用时显示「—」。
- 正式部署时，在模板根目录运行 `pnpm traffic` 并保持单实例常驻。默认监听本机 8787 端口，可用 `PENX_TRAFFIC_PORT` 修改。默认数据文件为 `traffic.local`，建议通过 `PENX_TRAFFIC_FILE` 指向发布目录外可写的持久化文件，确保更新站点时不会清空计数。
- 将同域名下的 `/api/penx-traffic` 转发给该服务，保留 Cookie 和请求头，关闭缓存。仅上传静态文件无法跨访客累计访问量。Nginx 配置示例如下。

```nginx
location = /api/penx-traffic {
    proxy_pass http://127.0.0.1:8787;
    proxy_cache off;
}
```

在 `.vitepress/config/blog.ts` 中将 `trafficUrl` 设为空字符串即可停用计数和隐藏两行数据。替换服务时，接口应接受带 `X-Penx-Visit: 1` 的同源 POST，计数后返回形如 `{"pv":123,"uv":45}` 的 JSON。

博客组件、数据索引、默认插画和统计服务均由主题包提供。修改 `.vitepress/config/blog.ts` 即可配置首页。分类、标签和归档页调用 `PenxPosts` 组件，不需要复制加载器。

## 目录结构

```text
vitpress-theme-penx-template/
  docs/                         # 站点内容（你主要改这里）
    index.md
    posts/                      # 博客文章
    examples/                   # 语法示例
    page/                       # 归档 / 标签 / 友链 / 关于等
    public/
  .vitepress/
    config.ts                   # 配置入口
    config/                     # 日常设置，博客首页修改 blog.ts
    node/                       # 本地主题联调
      preview.ts                # 切换本地主题和 npm 版本
    theme/                      # 浏览器端主题扩展
      index.ts                  # 引入主题包和样式
      home-icons.css            # 默认首页图标
  tests/                        # 模板构建与兼容性测试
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
pnpm traffic       # 独立启动正式统计服务
```

## 性能与功能开关

在[站点配置](./.vitepress/config.ts)的 `themeConfig.penx` 下调整图片预览、滚动条、返回顶部、侧栏折叠和主题增强。启用图片预览后，只有正文包含可预览图片的页面才会加载预览脚本。

新增或删除文章后，请同步更新首页按钮、导航和正文链接。`pnpm docs:build` 会检查 Markdown 死链。

## 单独使用主题包

模板通过 [npm](https://www.npmjs.com/package/vitepress-theme-penx) 安装 Penx。其他项目可安装相同版本组合。

```bash
pnpm add -D -E vitepress-theme-penx@0.5.0-alpha.3 vitepress@2.0.0-alpha.21 vue@3.5.47
```

升级前请核对[主题兼容矩阵](https://github.com/nicepoem/vitepress-theme-penx#兼容矩阵)。

## License

MIT

## 维护约定

新增通用功能、组件、统计服务和数据加载逻辑统一在主题仓库实现并测试。模板只维护站点配置、内容、素材和联调入口。更新版本时一并提交 package.json 和 pnpm-lock.yaml，并使用 PENX_STABLE=1 验证实际安装包。

## 本地联调主题开发版

默认安装使用 npm 锁定版本。在本机的 .vitepress/penx.local 中写入主题源码目录（相对 .vitepress 的路径，例如 `../../vitepress-theme-penx`），在主题目录安装依赖后运行模板的 `pnpm docs:dev`。顶栏显示本地主题版本，首页“体验自动侧栏”可查看排序演示。这个本地路径文件由 Git 忽略。

联调时，组件和样式从主题 src 加载。修改已有的 config 下 TypeScript 文件或 package.json 会触发重新构建并重启服务。新增配置文件或安装新依赖后请重新启动预览。每次开发主题功能都在模板中同步更新对应示例，验证页面效果和生产构建。

临时使用已安装版本可在启动命令前设置环境变量 `PENX_STABLE=1`。移除本地路径文件并重启即可长期恢复已安装版本。模板依赖及锁文件保留 npm 锁定版本。
