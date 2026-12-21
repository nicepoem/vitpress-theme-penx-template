/** 本地主题预览。通过 .vitepress/penx.local 在开发源码和已安装的 npm 包之间选择。 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { UserConfig } from 'vitepress'

type Config = typeof import('vitepress-theme-penx/config')

export async function previewTheme(): Promise<{
  definePenxConfig: Config['definePenxConfig']
  preview?: UserConfig['vite']
  version?: string
}> {
  const marker = resolve('.vitepress/penx.local')
  // 设置 PENX_STABLE=1 可临时验证已安装版本。
  if (!existsSync(marker) || process.env.PENX_STABLE === '1')
    return import('vitepress-theme-penx/config')

  // 标记文件里的相对路径以 .vitepress 为起点。
  const root = resolve('.vitepress', readFileSync(marker, 'utf8').trim())
  const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
  if (pkg.name !== 'vitepress-theme-penx') throw Error('请检查 .vitepress/penx.local 中的主题路径')
  const entry = resolve(root, 'dist/config/index.js')
  // Node 端配置先打包再导入，构建输入比产物新时自动重建。
  const inputs = ['package.json', 'tsup.config.ts', 'server/traffic.mjs', ...readdirSync(resolve(root, 'config'), { recursive: true })
    .filter(file => file.endsWith('.ts')).map(file => 'config/' + file)]
    .map(file => resolve(root, file).replaceAll('\\', '/'))
  if (!existsSync(entry) || inputs.some(file => statSync(file).mtimeMs > statSync(entry).mtimeMs)) {
    const cli = process.env.npm_execpath
    if (!cli) throw Error('请通过 pnpm docs:dev 启动主题预览')
    const js = /\.[cm]?js$/.test(cli)
    execFileSync(js ? process.execPath : cli, js ? [cli, 'run', 'build'] : ['run', 'build'], { cwd: root, stdio: 'inherit' })
  }
  const url = pathToFileURL(entry)
  // 避免导入缓存继续使用上一轮的构建结果。
  url.searchParams.set('build', String(Date.now()))
  const config: Config = await import(url.href)
  const src = resolve(root, 'src').replaceAll('\\', '/')
  return {
    definePenxConfig: config.definePenxConfig,
    version: pkg.version,
    preview: {
      plugins: [{
        name: 'penx:preview',
        config(config) {
          const site = (config as { vitepress?: { configDeps: string[] } }).vitepress
          // 将外部主题配置加入 VitePress 的开发监听范围。
          site?.configDeps.push(...inputs)
        },
      }],
      resolve: {
        // 两个仓库共享 Vue 和 VitePress，避免重复实例导致注入失效。
        dedupe: ['vue', 'vitepress'],
        // 直接加载开发版组件与样式，无需复制文件到模板。
        alias: [
          { find: /^vitepress-theme-penx$/, replacement: src + '/index.ts' },
          { find: /^vitepress-theme-penx\/style\.css$/, replacement: src + '/styles/index.css' },
        ],
      },
      server: { fs: { allow: [process.cwd(), src, resolve(root, 'node_modules')] } },
    },
  }
}
