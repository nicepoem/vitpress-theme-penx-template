---
date: 2026-07-03
categories: [前端开发]
tags: [CSS, 响应式]
description: 同一张卡片放在首页和分类页时，可用宽度不同。用容器查询调整列数，避免标题被挤成一列字。
sidebar: false
---

# 容器变窄时，文章卡片该排几列？

同一张卡片放在首页和分类页时，可用宽度不同。用容器查询调整列数，避免标题被挤成一列字。

## 先量内容区

浏览器宽度相同，带作者侧栏的首页会少出一截空间。把文章区设为查询容器，再根据它的宽度决定每行放多少张卡片。

## 一个最小示例

~~~css
.articles { container-type: inline-size; }
.feed { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
@container (max-width: 620px) {
  .feed { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
~~~
