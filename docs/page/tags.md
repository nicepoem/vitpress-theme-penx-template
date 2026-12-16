---
title: 标签
author: nicepoem
date: 2026-03-16
archive: false
layout: page
sidebar: false
aside: false
pageClass: penx-archive-page
---

<script setup>
import { data as posts } from '../.data/archive.data'
</script>

<PenxTaxonomy mode="tags" :items="posts" />
