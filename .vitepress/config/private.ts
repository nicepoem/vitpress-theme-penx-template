/**
 * 私密文章（themeConfig.penxPrivate）
 * 演示账号：penx / penx ；领域 guide：guide / guide
 */
export const penxPrivate = {
  enabled: true,
  expire: '1d',
  session: false,
  loginTitle: '私密文章',
  autoExcludeSearch: true,
  showLogout: true,
  /** 禁用 JS 时跳离站点（须站外地址） */
  noscriptRedirect: 'https://developer.mozilla.org/',
  pages: [
    { username: 'penx', password: 'penx' },
  ],
  realm: {
    guide: [
      { username: 'guide', password: 'guide' },
    ],
  },
}
