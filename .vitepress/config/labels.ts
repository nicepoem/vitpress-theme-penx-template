import type { DefaultTheme } from 'vitepress'

/** UI 中文文案（外观切换、侧栏菜单等） */
export const labels = {
  darkModeSwitchLabel: '外观',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
  sidebarMenuLabel: '菜单',
  returnToTopLabel: '回到顶部',
  langMenuLabel: '切换语言',
  skipToContentLabel: '跳到正文',
  /** 仅当未在顶栏展示更新日期时才会出现在页脚 */
  lastUpdated: {
    text: '最后更新于',
    formatOptions: {
      dateStyle: 'medium',
      forceLocale: true,
    },
  },
  // 这里仅修改目录标题，目录层级由 VitePress 的 outline 配置控制。
  outline: { label: '本页目录' },
  // 404 页的按钮文案和无障碍标签可分别设置。
  notFound: {
    title: '页面未找到',
    quote: '你访问的页面不存在，或已被移动。',
    linkLabel: '返回首页',
    linkText: '返回首页',
  },
} satisfies DefaultTheme.Config
