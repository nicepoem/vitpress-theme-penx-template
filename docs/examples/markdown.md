---
description: 体验代码高亮、行号、代码组和自定义提示框。
categories: [示例]
tags: [Markdown, 示例]
date: 2026-03-14
---

# Markdown 扩展示例

本页演示 VitePress 内置的部分 Markdown 扩展能力。

## 语法高亮

VitePress 基于 [Shiki](https://github.com/shikijs/shiki) 提供语法高亮，并支持行高亮等能力：

**输入**

````md
```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```
````

**输出**

```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```

## 自定义容器

**输入**

```md
::: info
这是一个信息框。
:::

::: tip
这是一条提示。
:::

::: warning
这是一条警告。
:::

::: danger
这是一条危险警告。
:::

::: details
这是一个详情块。
:::
```

**输出**

::: info
这是一个信息框。
:::

::: tip
这是一条提示。
:::

::: warning
这是一条警告。
:::

::: danger
这是一条危险警告。
:::

::: details
这是一个详情块。
:::

## 数学公式

行内公式使用单个 `$` 包裹，块级公式使用 `$$` 包裹。

当 $a \ne 0$ 时，方程 $(ax^2 + bx + c = 0)$ 有两个解：

$$
x = {-b \pm \sqrt{b^2-4ac} \over 2a}
$$

**麦克斯韦方程组：**

| 方程 | 说明 |
| --- | --- |
| $\nabla \cdot \vec{\mathbf{B}} = 0$ | $\vec{\mathbf{B}}$ 的散度为零 |
| $\nabla \times \vec{\mathbf{E}}\, +\, \frac1c\, \frac{\partial\vec{\mathbf{B}}}{\partial t} = \vec{\mathbf{0}}$ | $\vec{\mathbf{E}}$ 的旋度与 $\vec{\mathbf{B}}$ 的变化率成正比 |

## 代码组图标

使用 `::: code-group` 可为标签页自动匹配图标（如 npm / pnpm / yarn / bun）：

::: code-group

```sh [pnpm]
pnpm add vitepress-plugin-group-icons
```

```sh [npm]
npm install vitepress-plugin-group-icons
```

```sh [yarn]
yarn add vitepress-plugin-group-icons
```

```sh [bun]
bun add vitepress-plugin-group-icons
```

:::

## 更多

完整 Markdown 扩展列表请查看 [官方文档](https://vitepress.dev/guide/markdown)。

更多基础语法与 VitePress 扩展用法见 [Markdown 全量示例](/examples/markdown-full)。
