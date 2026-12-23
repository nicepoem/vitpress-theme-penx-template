/** 顶栏菜单与社交入口。数组顺序决定显示顺序。 */
import type { DefaultTheme } from 'vitepress'

/** 顶部导航：按需增删项或下拉分组 */
// 普通入口填写 link，下拉菜单使用 items。
export const nav: DefaultTheme.NavItem[] = [
  { text: '首页', link: '/' },
  {
    text: '指南',
    items: [
      { text: '介绍', link: '/guide/intro' },
      { text: '快速开始', link: '/guide/quickstart' },
      { text: '安装与升级', link: '/guide/install' },
      { text: '功能一览', link: '/guide/features' },
      { text: '博客使用', link: '/guide/blog' },
      { text: '站点页面', link: '/guide/pages' },
      { text: 'Markdown 增强', link: '/guide/markdown' },
    ],
  },
  {
    text: '配置',
    items: [
      { text: '配置总览', link: '/config/overview' },
      { text: 'definePenxConfig', link: '/config/define-penx-config' },
      { text: '功能开关', link: '/config/penx' },
      { text: '博客', link: '/config/penx-blog' },
      { text: '自动侧栏', link: '/config/sidebar' },
      { text: '文章与面包屑', link: '/config/article' },
      { text: '页脚与友链', link: '/config/footer-friends' },
      { text: '文案', link: '/config/locale' },
      { text: 'Frontmatter', link: '/config/frontmatter' },
    ],
  },
  {
    text: '开发',
    items: [
      { text: '扩展主题', link: '/develop/extend' },
      { text: '本地联调', link: '/develop/local-dev' },
      { text: '贡献与发布', link: '/develop/contribute' },
    ],
  },
  { text: '文章归档', link: '/page/archive' },
  {
    text: '页面',
    items: [
      { text: '时间轴', link: '/page/timeline' },
      { text: '标签', link: '/page/tags' },
      { text: '分类', link: '/page/categories' },
      { text: '友链', link: '/page/friends' },
      { text: '关于', link: '/page/about' },
    ],
  },
  {
    text: '示例',
    items: [
      { text: '示例目录', link: '/examples/' },
      { text: '自动侧栏', link: '/examples/sidebar' },
      { text: 'Markdown', link: '/examples/markdown' },
      { text: 'Markdown 全量', link: '/examples/markdown-full' },
    ],
  },
]

/**
 * 导航栏右侧社交链接
 * icon 可为 simple-icons 名称（https://simpleicons.org/），或 `{ svg: '...' }`
 */
// 图标名与目标链接成对配置。
export const socialLinks: DefaultTheme.SocialLink[] = [
  {
    icon: 'github',
    link: 'https://github.com/nicepoem/vitepress-theme-penx',
    ariaLabel: 'GitHub',
  },
]
