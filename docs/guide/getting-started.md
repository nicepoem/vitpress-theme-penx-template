---
description: 使用 pnpm 安装依赖，并启动 / 构建 VitPress 文档站。
categories: [指南]
tags: [指南, pnpm]
icon: simple-icons:pnpm
date: 2026-03-15
---

# 快速开始

本仓库统一使用 **pnpm**（勿用 npm / yarn 安装依赖）。

## 安装依赖

在仓库根目录：

```sh
pnpm install
```

## 本地预览

```sh
pnpm docs:dev
```

浏览器打开终端提示的本地地址即可。

## 构建与预览

```sh
pnpm docs:build
pnpm docs:preview
```
