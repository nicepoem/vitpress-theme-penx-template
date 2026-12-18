import type { DefaultTheme } from 'vitepress'

/** 顶部导航：按需增删项或下拉分组 */
export const nav: DefaultTheme.NavItem[] = [
  { text: '首页', link: '/' },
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
