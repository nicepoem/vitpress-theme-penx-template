/** 博客首页配置。路径均相对站点根，不含部署 base。 */
import type { PenxBlogOptions } from 'vitepress-theme-penx/config'

/** 仅加入博客流、不进归档的示例页（frontmatter 仍为 archive: false）。 */
const demoInclude = [
  '/examples/sidebar',
  '/examples/sorting/',
  '/examples/sorting/01.links',
  '/examples/sorting/01.notes',
] as const

export const blog: PenxBlogOptions = {
  // —— 首页与导航 ——
  defaultHome: 'blog', // 访客偏好写入 localStorage 后优先
  links: {
    about: '/page/about',
    tags: '/page/tags',
    categories: '/page/categories',
  },

  // —— 资料与侧栏（演示站显式开启；企业站可删，主题默认关闭） ——
  profileBio: '记录写作、代码与日常。',
  // profileAvatar: 'none', // 或 '/avatar.png'；默认内置插画
  showCalendar: true,
  showSiteInfo: true, // 上线日沿用 footer.ts → startDate
  showHotTags: true,
  // hotTagsLimit: 12,
  // postsPerPage: 10, // 0 关闭分页

  // —— 收录与分类覆盖 ——
  include: [...demoInclude],
  categories: {
    '/examples/sidebar': '文档指南',
    '/examples/sorting/': '文档指南',
    '/examples/sorting/01.links': '文档指南',
    '/examples/sorting/01.notes': '文档指南',
  },

  // —— 精选区（轮播 + 右侧两篇） ——
  showCarousel: true, // false 关闭整块
  carousel: {
    mode: 'manual', // 或 'popular'
    interval: 5000, // 毫秒；0 默认暂停
    limit: 3,
    viewsUrl: '', // popular 时可填 '/views.json'；勿放私密令牌
    articles: [
      '/examples/sidebar',
      '/posts/spring-mountain',
      '/posts/night-beacon',
    ],
  },
  sideArticles: [
    '/examples/markdown',
    '/examples/markdown-full',
  ],
  scenes: {
    '/examples/sidebar': 'train',
    '/posts/spring-mountain': 'mountain',
    '/posts/night-beacon': 'beacon',
  },
  // covers: { '/posts/spring-mountain': '/images/mountain.webp' },
  // coverPlaceholder: '/images/empty-cover.svg',

  // —— 统计与订阅 ——
  trafficUrl: '', // 静态站留空；需要 PV/UV 时改为 '/api/penx-traffic' 并 pnpm traffic
  // rss: true, // 需 site 配置 penxHostname
}
