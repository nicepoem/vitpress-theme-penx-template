import type { DefaultTheme } from 'vitepress'

/** UI 中文文案（外观切换、侧栏菜单等） */
export const labels: Pick<
  DefaultTheme.Config,
  | 'darkModeSwitchLabel'
  | 'lightModeSwitchTitle'
  | 'darkModeSwitchTitle'
  | 'sidebarMenuLabel'
  | 'returnToTopLabel'
  | 'langMenuLabel'
  | 'skipToContentLabel'
  | 'lastUpdated'
> = {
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
}
