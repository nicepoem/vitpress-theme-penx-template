/**
 * 增强页脚（Penx）：备案、运行时长、徽章等
 * 改这里即可；占位备案号请换成你的真实号码与链接。
 *
 * 对应 themeConfig.penxFooter
 */
export const penxFooter = {
  /** 仅首页显示增强页脚（备案 / 运行时长 / 徽章） */
  homeOnly: true,

  // 这里会渲染 HTML，只填写可信内容。
  message:
    '基于 <a href="https://vitepress.dev/" target="_blank" rel="noreferrer">VitePress</a>'
    + ' · 主题 <a href="https://github.com/nicepoem/vitepress-theme-penx" target="_blank" rel="noreferrer">Penx</a>',

  /** 站内链接由 VitePress 处理 base 和 cleanUrls */
  // links: [
  //   { text: '关于', link: '/page/about' },
  //   { text: '友链', link: '/page/friends' },
  // ],

  // 每项对应一枚徽章，src 指向图片，href 指向点击后的页面。
  badges: [
    {
      alt: 'VitePress',
      src: 'https://img.shields.io/badge/-VitePress-646CFF?logo=VitePress&logoColor=FFF',
      href: 'https://vitepress.dev/',
    },
    {
      alt: 'Vue3',
      src: 'https://img.shields.io/badge/-Vue3-4FC08D?logo=Vue.js&logoColor=FFF',
      href: 'https://vuejs.org/',
    },
    {
      alt: 'Vite',
      src: 'https://img.shields.io/badge/-Vite-646CFF?logo=Vite&logoColor=FFF',
      href: 'https://vitejs.dev/',
    },
    {
      alt: 'pnpm',
      src: 'https://img.shields.io/badge/-pnpm-F69220?logo=pnpm&logoColor=FFF',
      href: 'https://pnpm.io/',
    },
  ],

  /** ICP 备案：换成你的号码 */
  icp: {
    text: '京ICP备00000000号-1',
    link: 'https://beian.miit.gov.cn/',
  },

  /** 公安备案：换成你的号码与查询链接 */
  police: {
    text: '京公网安备11000000000000号',
    link: 'https://beian.mps.gov.cn/#/query/webSearch',
  },

  /** 站点上线日期 → 页脚实时显示运行时长 */
  startDate: '2026-03-15',
  // 设为 false 可隐藏计时器并保留上线日期。
  showRuntime: true,

  copyright: 'Copyright © 2026 Penx · VitePress Docs',
}

/** 文档页上一篇 / 下一篇文案（与站点页脚无关） */
export const docFooter = {
  prev: '上一篇',
  next: '下一篇',
}
