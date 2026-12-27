/** 站点入口。导航、文章和页脚在 config 下分开维护，博客首页配置见 blog.ts。 */
import { previewTheme } from './node/preview.ts'
import { articleMeta, author } from './config/article.ts'
import { docFooter, penxFooter } from './config/footer.ts'
import { penxFriends } from './config/friends.ts'
import { labels } from './config/labels.ts'
import { nav, socialLinks } from './config/nav.ts'
import { logo, site } from './config/site.ts'
import { blog } from './config/blog.ts'

// 开发版会返回本地别名和版本号，正式版沿用站点标题。
const { definePenxConfig, preview, version } = await previewTheme()

/**
 * 站点配置入口（用户主要改 .vitepress/config/*）
 * - nav / footer / labels … → 各独立文件
 * - sidebar → 默认按 docs/ 目录自动生成，一般无需手写
 * - 使用 penxSidebar 自定义分组，配置为 false 可关闭自动侧栏
 */
const labelsByDirectory: Record<string, string> = {
  guide: '指南',
  config: '配置',
  develop: '开发',
  examples: '示例',
  'examples/sorting': '排序演示',
  page: '站点',
}

export default definePenxConfig({
  ...site,
  vite: {
    ...preview,
  },
  penxSidebar: {
    // false 表示首次打开目录时展开分组。
    collapsed: false,
    sidebarResolved(data) {
      if (!Array.isArray(data))
        return data
      // 只替换显示名称，原有链接和子目录保持不变。
      return data.map(item => ({ ...item, text: labelsByDirectory[item.text] ?? item.text }))
    },
  },
  themeConfig: {
    penxBlog: blog,
    breadcrumb: { labels: labelsByDirectory, showCurrentName: true },
    // 功能开关默认开启。企业文档站可设 codeChrome: 'minimal' 去掉 Mac 代码圆点。
    // penx: {
    //   readingMemory: true,
    //   mediumZoom: true,
    //   customScrollbar: true,
    //   backToTop: true,
    //   sidebarCollapse: true,
    //   themeEnhance: true,
    //   codeChrome: 'minimal',
    // },
    logo,
    siteTitle: preview ? 'Vitepress Theme Penx · ' + version : site.title,
    nav,
    // sidebar 由 Penx 按目录生成
    socialLinks,
    penxFooter,
    penxFriends,
    docFooter,
    ...labels,
    author,
    articleMeta,
  },
})
