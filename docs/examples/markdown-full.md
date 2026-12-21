---
description: 对照源码与渲染效果，学习表格、公式和自定义容器。
categories: [示例]
tags: [Markdown, 示例]
date: 2026-03-14
---

# 探索 Markdown 的奇妙世界

欢迎来到 Markdown 的奇妙世界！本页演示本模板已启用的 Markdown 基础语法与 VitePress 扩展能力，方便对照写法与渲染效果。

Markdown 是一种轻量级标记语言，用于格式化纯文本。它以简单、直观的语法而著称，可以快速地生成 HTML。

[[toc]]

## Markdown 基础语法

### 1. 标题：让你的内容层次分明

用 `#` 号来创建标题。标题从 `#` 开始，`#` 的数量表示标题的级别。

```md
# 一级标题
## 二级标题
### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题
```

页面右侧大纲会根据这些标题自动生成导航。

### 2. 段落与换行：自然流畅

Markdown 中的段落就是一行接一行的文本。要创建新段落，只需在两行文本之间空一行。

### 3. 字体样式：强调你的文字

- **粗体**：用两个星号或下划线包裹文字，如 `**粗体**` 或 `__粗体__`。
- _斜体_：用一个星号或下划线包裹文字，如 `*斜体*` 或 `_斜体_`。
- ~~删除线~~：用两个波浪线包裹文字，如 `~~删除线~~`。
- ==高亮==：用两个等号包裹文字，如 `==高亮==`。
- ++下划线++：用两个加号包裹文字，如 `++下划线++`。
- 下标：用单个波浪线包裹，如 H~2~O → H~2~O。
- 上标：用单个脱字符包裹，如 29^th^ → 29^th^；也可写 X^2^ + Y^2^ = Z^2^ → X^2^ + Y^2^ = Z^2^。

这些简单的标记可以让你的内容更有层次感和重点突出。

> [!NOTE]
> 下标语法 `~...~` 与删除线 `~~...~~` 不冲突；上标为 `^...^`。复杂公式仍建议用 LaTeX（`$H_2O$` / `$x^{2}$`）。

### 4. 列表：整洁有序

- **无序列表**：用 `-`、`*` 或 `+` 加空格开始一行。
- **有序列表**：使用数字加点号（`1.`、`2.`）开始一行。
- **任务列表**：用 `- [ ]` / `- [x]` 表示未完成 / 已完成。

在列表中嵌套其他内容？只需缩进即可实现嵌套效果。

- 无序列表项 1
  1. 嵌套有序列表项 1
  2. 嵌套有序列表项 2
- 无序列表项 2

1. 有序列表项 1
2. 有序列表项 2

- [ ] 任务列表项 1
- [ ] 任务列表项 2
- [ ] 任务列表项 3
- [x] 任务列表项 4（已完成）

### 5. 链接与图片：丰富内容

- **链接**：用方括号和圆括号创建链接 `[显示文本](链接地址)`。
- **图片**：和链接类似，只需在前面加上 `!`，如 `![描述文本](图片链接)`。

[访问 VitePress](https://vitepress.dev/)

![VitePress](https://vitepress.dev/vitepress-logo-large.webp)

外链会自动加上 `target="_blank"`；站内链接会走 SPA 路由。

### 6. 引用：引用名言或引人深思的句子

使用 `>` 来创建引用；多层引用在前一层 `>` 后再加一个即可。

> 这是一个引用
>
> > 这是嵌套引用

也可配合快捷键标记：按 <kbd>Ctrl</kbd> + <kbd>K</kbd> 可在许多编辑器中插入链接。

### 7. 代码块：展示你的代码

- **行内代码**：用反引号包裹，如 `code`。
- **代码块**：用三个反引号包裹，并指定语言，如：

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
        System.out.println("Hello, VitPress!");
    }
}
```

本模板默认开启行号（`markdown.lineNumbers: true`）。更丰富的 Shiki 能力见下文「VitePress 扩展」。

### 8. 分割线：分割内容

用三个或更多的 `-`、`*` 或 `_` 来创建分割线。

---

为你的内容添加视觉分隔。

### 9. 表格：清晰展示数据

Markdown 支持表格；可用 `:---` / `:---:` / `---:` 控制左/中/右对齐。

| 平台    | 地址                               | Stars |
| :------ | :--------------------------------: | ----: |
| github  | https://github.com/vuejs/vitepress |  15k+ |
| npm     | https://www.npmjs.com/package/vitepress |  周下载量 |

### 10. 目录：自动生成文档导航

在文档中单独一行写入 `[[toc]]`，即可根据标题生成目录（本页开头已插入一处）。也可使用右侧大纲导航。

```md
[[toc]]
```

## Markdown 进阶技巧

### LaTeX 数学公式

Markdown 允许嵌入 LaTeX 语法展示数学公式（本模板已开启 `math: true`）：

- **行内公式**：用 `$` 包裹公式，如 $E = mc^2$。
- **块级公式**：用 `$$` 包裹公式，如：

$$
\begin{aligned}
d_{i, j} &\leftarrow d_{i, j} + 1 \\
d_{i, y + 1} &\leftarrow d_{i, y + 1} - 1 \\
d_{x + 1, j} &\leftarrow d_{x + 1, j} - 1 \\
d_{x + 1, y + 1} &\leftarrow d_{x + 1, y + 1} + 1
\end{aligned}
$$

也支持 **LaTeX 标准格式**：

- **行内公式**：用 `\(...\)` 包裹，如 \(x^2 + y^2 = z^2\)。
- **块级公式**：用 `\[...\]` 包裹。

混合使用示例：传统格式 $a + b = c$ 和 LaTeX 格式 \(d + e = f\) 可以在同一段落中共存。

1. 列表内块公式 1

$$
\chi^2 = \sum \frac{(O - E)^2}{E}
$$

2. 列表内块公式 2

$$
\chi^2 = \sum \frac{(|O - E| - 0.5)^2}{E}
$$

> [!TIP]
> 公式由 MathJax 渲染。更多写法见 [MathJax 文档](https://docs.mathjax.org/)。

## VitePress 扩展

以下能力均为 VitePress 内置或本模板已启用的扩展，无需额外配置即可使用。

### 1. 自定义容器

```md
::: info
这是一个信息框。
:::

::: tip 自定义标题
这是一条提示。
:::

::: warning
这是一条警告。
:::

::: danger
这是一条危险警告。
:::

::: details 点击展开
这是一个详情块。
:::
```

::: info
这是一个信息框。
:::

::: tip 自定义标题
这是一条提示。
:::

::: warning
这是一条警告。
:::

::: danger
这是一条危险警告。
:::

::: details 点击展开
这是一个详情块。
:::

### 2. GitHub 风格 Alerts

使用 `> [!类型]` 语法；类型后可跟自定义标题。

> [!NOTE]
> 提醒读者即使在快速浏览时也应留意的信息。

> [!TIP]
> 帮助读者更顺利完成操作的小技巧。

> [!IMPORTANT]
> 读者必须知晓的重要信息。

> [!WARNING]
> 需要立即引起注意的关键内容。

> [!CAUTION]
> 可能带来负面影响的操作提示。

容器（`:::`）与 Alerts（`> [!...]`）可按场景选用，视觉风格略有不同。

### 3. 代码组与图标

使用 `::: code-group` 分组多个代码块；本模板已接入 `vitepress-plugin-group-icons`，常见包管理器标签会自动带图标。

::: code-group

```sh [pnpm]
pnpm add vitepress
```

```sh [npm]
npm install vitepress
```

```sh [yarn]
yarn add vitepress
```

```sh [bun]
bun add vitepress
```

:::

### 4. Shiki 行高亮与注解

**行高亮**（花括号指定行号）：

```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```

**差分 / 聚焦 / 错误标注**：

```ts
export function add(a: number, b: number) {
  // 旧实现
  return a - b // [!code --]
  // 新实现
  return a + b // [!code ++]
}
```

```js
console.log('未聚焦')
console.log('聚焦行') // [!code focus]
console.log('警告示例') // [!code warning]
console.log('错误示例') // [!code error]
```

**单块行号开关**（覆盖全局 `lineNumbers`）：

```js:no-line-numbers
// 本块关闭行号
const off = true
```

```js:line-numbers
// 本块显式开启行号
const on = true
```

### 5. 导入代码片段

正式项目可用 `<<< @/path/to/file.js` 从 `docs` 根目录导入外部文件。本页改为内联演示同等内容：

```js
/** Demo snippet for VitePress <<< import */
export function greet(name = 'VitPress') {
  return `Hello, ${name}!`
}

console.log(greet())
```

指定语言与行高亮、行号时，写法类似 `<<< @/path/to/file.js{2,3 js:line-numbers}`：

```js{2,3}:line-numbers
/** Demo snippet for VitePress <<< import */
export function greet(name = 'VitPress') {
  return `Hello, ${name}!`
}

console.log(greet())
```

### 6. Emoji

支持短代码与直接粘贴：

:tada: :100: :rocket: :warning:

🎉 💯 🚀 ⚠️

### 7. 脚注

脚注写法如下[^demo-note]，也支持行内脚注^[这是一条行内脚注。]。

[^demo-note]: 脚注定义会出现在页面底部，正文里可写 **Markdown**。

### 8. 自定义标题锚点 {#custom-anchor-demo}

在标题后追加 `{#id}` 可指定锚点，例如本节锚点为 `#custom-anchor-demo`：

```md
### 8. 自定义标题锚点 {#custom-anchor-demo}
```

可直接链接到 [本小节](#custom-anchor-demo)。

### 9. Badge 徽章 <Badge type="tip" text="内置" />

在标题或正文中使用全局组件 `<Badge />`：

```md
### 标题 <Badge type="info" text="default" />
### 标题 <Badge type="tip" text="^1.9.0" />
### 标题 <Badge type="warning" text="beta" />
### 标题 <Badge type="danger" text="deprecated" />
```

### 标题 <Badge type="info" text="default" />

### 标题 <Badge type="tip" text="^1.9.0" />

### 标题 <Badge type="warning" text="beta" />

### 标题 <Badge type="danger" text="deprecated" />

## 结语

掌握基础语法与 VitePress 扩展后，即可高效撰写技术文档。右侧大纲、主题增强与侧边栏折叠等能力可与上述写法配合使用。

## 推荐阅读

- [VitePress Markdown 扩展（官方）](https://vitepress.dev/guide/markdown)
- [本仓库 Markdown 扩展示例](/examples/markdown)
