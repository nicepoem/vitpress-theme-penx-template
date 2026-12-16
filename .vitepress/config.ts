import { definePenxConfig } from 'vitepress-theme-penx/config'
import { articleMeta, author } from './config/article.ts'
import { docFooter, penxFooter } from './config/footer.ts'
import { penxFriends } from './config/friends.ts'
import { labels } from './config/labels.ts'
import { nav } from './config/nav.ts'
import { notFound } from './config/notFound.ts'
import { outline } from './config/outline.ts'
import { penxPrivate } from './config/private.ts'
import { logo, site } from './config/site.ts'
import { socialLinks } from './config/social.ts'

/**
 * 站点配置入口（用户主要改 .vitepress/config/*）
 * - nav / social / footer / labels … → 各独立文件
 * - sidebar → 默认按 docs/ 目录自动生成，一般无需手写
 * - 覆盖自动侧栏策略时可加 penxSidebar
 * - 私密页 search:false / noscript 由 definePenxConfig + penxPrivate 自动处理
 */
export default definePenxConfig({
  ...site,
  themeConfig: {
    logo,
    nav,
    // sidebar 由 vitepress-plugin-sidebar-resolve 按目录注入
    socialLinks,
    penxFooter,
    penxFriends,
    penxPrivate,
    docFooter,
    outline,
    ...labels,
    notFound,
    author,
    articleMeta,
  },
})
