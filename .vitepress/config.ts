import { previewTheme } from './config/preview.ts'
const { definePenxConfig, preview, version } = await previewTheme()
import { articleMeta, author } from './config/article.ts'
import { docFooter, penxFooter } from './config/footer.ts'
import { penxFriends } from './config/friends.ts'
import { labels } from './config/labels.ts'
import { nav } from './config/nav.ts'
import { notFound } from './config/notFound.ts'
import { outline } from './config/outline.ts'
import { logo, site } from './config/site.ts'
import { socialLinks } from './config/social.ts'

/**
 * 站点配置入口（用户主要改 .vitepress/config/*）
 * - nav / social / footer / labels … → 各独立文件
 * - sidebar → 默认按 docs/ 目录自动生成，一般无需手写
 * - 使用 penxSidebar 自定义分组，配置为 false 可关闭自动侧栏
 */
const labelsByDirectory: Record<string, string> = { examples: '示例', 'examples/sorting': '排序演示', page: '站点' }

export default definePenxConfig({
  ...site,
  vite: preview,
  penxSidebar: {
    collapsed: false,
    sidebarResolved(data) {
      if (!Array.isArray(data))
        return data
      return data.map(item => ({ ...item, text: labelsByDirectory[item.text] ?? item.text }))
    },
  },
  themeConfig: {
    breadcrumb: { labels: labelsByDirectory, showCurrentName: true },
    logo,
    siteTitle: preview ? 'Penx · ' + version : site.title,
    nav,
    // sidebar 由 Penx 按目录生成
    socialLinks,
    penxFooter,
    penxFriends,
    docFooter,
    outline,
    ...labels,
    notFound,
    author,
    articleMeta,
  },
})
