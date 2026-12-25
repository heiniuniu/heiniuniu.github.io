# heiniuniu 的个人博客

[访问博客](https://heiniuniu.github.io/) · [新建文章](https://github.com/heiniuniu/heiniuniu.github.io/new/master/_posts) · [订阅 RSS](https://heiniuniu.github.io/feed.xml)

这是一个用 Jekyll 生成的中文静态博客。GitHub Pages 从 `master` 分支根目录构建。首页夜景与文章插画随仓库一起提供，搜索在浏览器本地完成。

## 写一篇文章

1. 点击上方的「新建文章」，在 `_posts` 目录下创建文件，按 `YYYY-MM-DD-英文短名.md` 命名。日期换成实际发布日期，英文短名要唯一，例如 `2026-12-25-first-note.md` 对应 `/posts/first-note/`。
2. 复制下面的模板，保留第一行和第二条分隔线。正文使用 Markdown。
3. 将内容提交到 `master`。等 [Pages 构建](https://github.com/heiniuniu/heiniuniu.github.io/actions)完成，再检查首页和文章地址。首页列出最新六篇，其他文章都在归档中。

```markdown
---
title: "第一篇笔记"
description: "写一句能帮读者判断内容的简短摘要。"
tags: [编程, 随笔]
cover: terminal
---

从这里开始写正文。

## 一个小标题

这里可以放代码、图片或链接。
```

- `cover` 可填 `terminal`、`rocket` 或 `sunset`，默认使用 `terminal`。自定义封面放进 `assets/images/`，建议用宽高比 2:1 的 PNG 图片，字段里只填不带扩展名的文件名。
- 第一个标签显示在首页，所有标签都会进入标签页与站内搜索。
- 同一天发布多篇文章，可在头部加一行 `date: 2026-12-25 10:30:00 +0800` 指定时间。本站按北京时间排列。
- 仓库公开。未准备公开的笔记请保留在本机，避免把私人信息写进提交历史。

## 调整站点

- `_config.yml` 管理站点地址和首页简介，`about.html` 是关于页。
- `_layouts/` 与 `_includes/` 存放页面模板和通用组件。首页像素字标在 `_includes/wordmark.svg`。
- `assets/site.css` 控制配色与排版，`assets/site.js` 负责搜索、标签筛选和代码复制。
- `assets/skyline.js` 绘制像素夜景。关闭脚本时会显示静态图 `assets/images/night.png`。

## 本地预览

直接在 GitHub 上写文章无需安装工具。若本机已安装 Ruby、Jekyll 3.10、kramdown-parser-gfm 和 WEBrick，可在仓库根目录运行以下命令。

```sh
jekyll serve
```

用浏览器打开 [http://127.0.0.1:4000/](http://127.0.0.1:4000/)。修改 `_config.yml` 后重启预览。生成的 `_site/` 无需提交。
