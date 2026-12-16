/** 站点身份与资源 */

export const site = {
  /** Markdown 内容目录（相对仓库根） */
  srcDir: 'docs',
  lang: 'zh-CN',
  title: 'Penx',
  description: 'Penx — VitePress 主题扩展演示站',
  /** 去掉链接中的 .html 后缀（部署需支持干净 URL） */
  cleanUrls: true,
  /** 启用后可显示文章「更新日期」（需 git 提交记录） */
  lastUpdated: true,
} as const

/** 顶栏标题旁 logo（文件放在 docs/public） */
export const logo = {
  src: '/logo.png',
  alt: 'Penx',
} as const

