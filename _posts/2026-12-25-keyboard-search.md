---
title: 给博客加一个 ⌘ K 搜索框
description: 用原生 JavaScript 做站内搜索，让键盘也能完成从输入到打开文章的全过程。
tags: [JavaScript, 前端]
cover: terminal
date: 2026-12-25 09:30:00 +0800
---

试着按下 `⌘ K`，在搜索框里输入「像素」，然后按回车。Windows 和 Linux 上用 `Ctrl K`。这几步就能从当前页面跳到写日落的那篇文章。

这个搜索框有一个很小的索引。打开网页时，文章标题、摘要和标签已经跟着 HTML 一起到了浏览器里。搜索时无需再发送请求。

## 让普通链接承担索引的工作

每篇文章对应一个链接。标题和标签直接显示，摘要放在 `data-search` 属性里。下面是一条简化后的记录。

```html
<a href="/posts/pixel-sunset/" data-search="画一轮带条纹的落日">
  <strong>用 CSS 画一场像素日落</strong>
  <small>CSS · 前端</small>
</a>
```

链接有个好处，浏览器已经知道怎样用 Tab 键聚焦、用回车打开，以及怎样在新标签页中打开它。

## 多个词可以分开命中

比如搜「日落 前端」，前一个词出现在标题里，后一个词出现在标签里。把每条记录合并成一个字符串，再用 `every` 要求每个词都出现，就能处理这种情况。

```js
function match(link, query) {
  const text = [link.textContent, link.dataset.search]
    .join(' ').toLowerCase();
  const words = query.trim().toLowerCase().split(/\s+/);
  return words.every(word => text.includes(word));
}
```

输入变化时，把不匹配的链接设为 `hidden`。清空输入框后，空字符串能匹配所有记录，完整列表自然就回来了。

## 最容易漏掉的是中文输入法

中文选词时也会用到回车。此时输入法还在组合字符，网页应该把回车留给输入法。处理按键前，先判断 `event.isComposing`。

```js
dialog.addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key !== 'Enter' || event.target !== query) return;
  event.preventDefault();
  dialog.querySelector('a:not([hidden])')?.click();
});
```

这个博客还支持用上下方向键逐项选择，按 Esc 关闭。文章少的时候，这样的索引足够轻便。如果以后需要搜正文，可以把正文索引拆成单独的文件，在第一次打开搜索框时再加载。
