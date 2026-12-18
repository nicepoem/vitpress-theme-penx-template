import { createContentLoader } from 'vitepress'
import { articleMeta } from '../../.vitepress/config/article.ts'

export interface ArchiveItem {
  title: string
  url: string
  date: string
  dateTime: number
  excerpt: string
  categories: string[]
  tags: string[]
  icon: string
  badge: string
}

declare const data: ArchiveItem[]
export { data }

// 静态构建和浏览器使用固定时区，避免元旦文章因构建机时区变成上一年。
const archiveDate = new Intl.DateTimeFormat('sv-SE', {
  dateStyle: 'short',
  timeZone: (articleMeta as { timeZone?: string }).timeZone ?? 'Asia/Shanghai',
})

function formatDate(input: unknown): { date: string, dateTime: number } {
  if (input == null || input === '')
    return { date: '', dateTime: 0 }

  const d = input instanceof Date ? input : new Date(typeof input === 'number' ? input : String(input))
  if (Number.isNaN(d.getTime()))
    return { date: String(input), dateTime: 0 }

  const calendarDate = typeof input === 'string'
    ? /^(\d{4}-\d{2}-\d{2})(?:[T ]\d{2}:\d{2}(?::\d{2})?)?$/.exec(input)?.[1]
    : undefined
  return {
    date: calendarDate ?? archiveDate.format(d),
    dateTime: d.getTime(),
  }
}

function resolveTitle(src: string | undefined, frontmatter: Record<string, unknown>, url: string) {
  if (typeof frontmatter.title === 'string' && frontmatter.title.trim())
    return frontmatter.title.trim()

  if (src) {
    const match = src.match(/^#\s+(.+)$/m)
    if (match?.[1])
      return match[1].replace(/\s*\{#.*\}\s*$/, '').trim()
  }

  const seg = url.split('/').filter(Boolean).pop() || url
  return decodeURIComponent(seg.replace(/\.html$/, ''))
}

function resolveExcerpt(src: string | undefined, frontmatter: Record<string, unknown>) {
  if (typeof frontmatter.description === 'string' && frontmatter.description.trim())
    return frontmatter.description.trim()
  if (typeof frontmatter.excerpt === 'string' && frontmatter.excerpt.trim())
    return frontmatter.excerpt.trim()

  if (!src)
    return ''

  const body = src
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/^#\s+.+$/m, '')
    .trim()

  const para = body
    .split(/\n\s*\n/)
    .map(block => block.replace(/^>\s?/gm, '').replace(/[#>*`\[\]()_-]/g, ' ').replace(/\s+/g, ' ').trim())
    .find(block => block.length > 12)

  if (!para)
    return ''
  return para.length > 120 ? `${para.slice(0, 120).trim()}…` : para
}

function resolveList(raw: unknown): string[] {
  if (Array.isArray(raw))
    return raw.map(String).filter(Boolean)
  if (typeof raw === 'string' && raw.trim())
    return raw.split(/[,，\s]+/).filter(Boolean)
  return []
}

function resolveTags(frontmatter: Record<string, unknown>): string[] {
  return resolveList(frontmatter.tags ?? frontmatter.tag)
}

function resolveCategories(frontmatter: Record<string, unknown>): string[] {
  return resolveList(frontmatter.categories ?? frontmatter.category)
}

/** YesIcon / Iconify 名称，如 simple-icons:apple */
function resolveIcon(frontmatter: Record<string, unknown>): string {
  const raw = frontmatter.icon
  return typeof raw === 'string' ? raw.trim() : ''
}

/** 扫描 docs 下全部 Markdown，生成归档数据 */
export default createContentLoader('**/*.md', {
  includeSrc: true,
  transform(rawData): ArchiveItem[] {
    return rawData
      .filter((page) => {
        const url = page.url.replace(/\.html$/, '')
        const fm = page.frontmatter || {}
        if (fm.layout === 'home')
          return false
        if (fm.archive === false)
          return false
        // 首页与 docs/page 下的站点页不进入归档列表
        if (url === '/' || url === '/page' || url.startsWith('/page/'))
          return false
        return true
      })
      .map((page) => {
        // createContentLoader 已按 cleanUrls 生成目标路径，保留 .html 后缀。
        const url = page.url
        const fm = page.frontmatter || {}
        const { date, dateTime } = formatDate(fm.date ?? fm.createTime ?? fm.createDate)
        return {
          title: resolveTitle(page.src, fm, url),
          url,
          date,
          dateTime,
          excerpt: resolveExcerpt(page.src, fm),
          categories: resolveCategories(fm),
          tags: resolveTags(fm),
          icon: resolveIcon(fm),
          badge: typeof fm.badge === 'string' ? fm.badge : '',
        }
      })
      .sort((a, b) => b.dateTime - a.dateTime || a.title.localeCompare(b.title, 'zh-CN'))
  },
})
