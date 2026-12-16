---
author: nicepoem
date: 2026-03-15
categories: [指南]
tags: [指南, Markdown]
---

# 撰写内容

日常只需关心 `docs` 目录下的 Markdown 与资源。

## 推荐目录

```text
docs/                   # 内容（srcDir）
  index.md              # 首页（home layout）
  guide/                # 指南分组
    getting-started.md
    writing.md
  examples/             # 示例分组（可删）
  page/                 # 站点页（时间轴 / 归档 / 标签 / 分类 / 友链 / 关于）
  .data/                # 内容数据加载器（如归档列表）
  guide/                # 指南（含 theme.md）
  public/               # 静态资源（logo 等）
.vitepress/             # 仓库根：站点配置与主题入口
  config.ts             # 入口（汇总各模块）
  config/               # nav、social、footer 等
  theme/index.ts
```

新增章节：在 `docs` 下新建文件夹或 `.md` 即可，侧边栏由 Penx 内置插件按目录扫描生成。导航与站点外观改 `.vitepress/config/`。

## 命名与排序

- 侧栏文案优先取页面一级标题（`# 标题`）。
- 需要固定顺序时，可用文件名前缀：`01.intro.md`、`02.setup.md`（前缀不会出现在面包屑里）。
- 各目录的 `index.md` 默认不进入侧栏，可用作分组首页。

## 文章信息（可选）

在 frontmatter 中写作者与创建日期，顶栏面包屑旁会显示：

```md
---
author: your-name
date: 2026-03-15
---
```

站点级默认作者与开关见 `.vitepress/config/article.ts`，字段说明见 [面包屑与文章信息](/theme/06.breadcrumb)。侧栏扫描规则见 [侧边栏](/theme/04.sidebar)。
