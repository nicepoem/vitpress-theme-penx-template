/** 博客首页专用设置。文章路径从站点根目录开始，不含部署前缀。 */
import type { PenxBlogOptions } from 'vitepress-theme-penx/config'

export const blog: PenxBlogOptions = {
  links: { about: '/page/about', tags: '/page/tags', categories: '/page/categories' },
  defaultHome: 'blog', // 首屏与 SSR 默认博客；访客选择优先
  // 只在博客额外展示这些示例，归档仍遵循 archive: false。
  include: ['/examples/sidebar', '/examples/sorting/', '/examples/sorting/01.links', '/examples/sorting/01.notes'],
  // 分类覆盖仅针对会出现在博客流中的路径（include 或默认可归档文）。
  categories: {
    '/examples/sidebar': '文档指南',
    '/examples/sorting/': '文档指南',
    '/examples/sorting/01.links': '文档指南',
    '/examples/sorting/01.notes': '文档指南',
  },
  profileBio: '记录写作、代码与日常。',
  // 演示站显式开启侧栏装饰；企业站可省略（主题默认关闭日历、站点信息与热门标签）。
  showCalendar: true,
  showSiteInfo: true, // 上线日期沿用 footer.ts 的 startDate
  showHotTags: true,
  // hotTagsLimit: 12,
  // postsPerPage: 10, // 首页文章分页；0 关闭
  // profileAvatar: 'none', // 或 '/avatar.png'；默认内置插画
  // 纯静态部署请保持空字符串，侧栏不请求计数。需要 PV/UV 时再改为 '/api/penx-traffic' 并运行 pnpm traffic。
  trafficUrl: '',
  // 构建产出 rss.xml（需在 site 配置中填写 penxHostname）。演示站可按需打开。
  // rss: true,
  carousel: {
    // manual 按 articles 的顺序展示，popular 按浏览量从高到低展示。
    mode: 'manual',
    interval: 5000, // 毫秒，0 表示默认暂停
    limit: 3, // 热门文章数量
    // 可填 '/views.json'（放在 docs/public 下）或允许跨域的公开接口。
    // 返回格式 { "/posts/spring-mountain": 128, "/examples/sidebar": 96 }
    // 无可用统计时依次使用文章 frontmatter 的 views 数值、手动选文。
    // 此配置会发送到浏览器，请勿填写私密令牌。
    viewsUrl: '',
    articles: [
      '/examples/sidebar',
      '/posts/spring-mountain',
      '/posts/night-beacon',
    ],
  },
  // 右侧最多两篇，自动跳过与轮播重复的文章。
  sideArticles: [
    '/examples/markdown',
    '/examples/markdown-full',
  ],
  // 无封面时让内置插画跟随文章，不受热门排序影响。
  scenes: {
    '/examples/sidebar': 'train',
    '/posts/spring-mountain': 'mountain',
    '/posts/night-beacon': 'beacon',
  },
  // 按路径覆盖文章封面，留空时优先读取文章 frontmatter 的 cover。
  covers: {
    // '/posts/spring-mountain': '/images/mountain.webp',
  },
}
