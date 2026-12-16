import type { DefaultTheme } from 'vitepress'

/** 顶部导航：按需增删项或下拉分组 */
export const nav: DefaultTheme.NavItem[] = [
  { text: '首页', link: '/' },
  { text: '指南', link: '/guide/' },
  { text: '主题能力', link: '/guide/theme' },
  {
    text: '页面',
    items: [
      { text: '时间轴', link: '/page/timeline' },
      { text: '归档', link: '/page/archive' },
      { text: '标签', link: '/page/tags' },
      { text: '分类', link: '/page/categories' },
      { text: '友链', link: '/page/friends' },
      { text: '登录页', link: '/page/login' },
      { text: '关于', link: '/page/about' },
    ],
  },
  {
    text: '示例',
    items: [
      { text: 'Markdown', link: '/examples/markdown' },
      { text: 'Markdown 全量', link: '/examples/markdown-full' },
      { text: '私密文章', link: '/examples/private' },
    ],
  },
]
