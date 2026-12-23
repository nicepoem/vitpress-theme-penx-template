/** 博客组件和全站统计由主题包提供；首页特性图标使用主题约定的 mask 样式。 */
import type { Theme } from 'vitepress'
import Penx from 'vitepress-theme-penx'
import 'vitepress-theme-penx/style.css'
import 'vitepress-theme-penx/home-icons.css'

export default {
  extends: Penx,
} satisfies Theme
