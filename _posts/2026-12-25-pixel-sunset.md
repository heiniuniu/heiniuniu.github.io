---
title: 用 CSS 画一场像素日落
description: 把天空、太阳和山脊拆成三层，用渐变和裁剪拼出一张复古风景。
tags: [CSS, 前端, 像素画]
cover: sunset
date: 2026-12-25 09:28:00 +0800
---

一条深紫色的山脊，能让一个平面的圆突然有了距离。先看这张用 CSS 画出来的小景。

<style>
.dusk {
  position: relative;
  overflow: hidden;
  aspect-ratio: 2 / 1;
  background: linear-gradient(#382064, #ef527b 46%, #ffbe76 78%);
}
.dusk::before {
  content: "";
  position: absolute;
  width: 36%;
  aspect-ratio: 1;
  left: 32%;
  top: 16%;
  border-radius: 50%;
  background: linear-gradient(#fffed7, #ffd365);
  mask: linear-gradient(black 46%, transparent 46%),
        repeating-linear-gradient(black 0 7px, transparent 7px 10px);
}
.dusk::after {
  content: "";
  position: absolute;
  inset: 0;
  background: #21173e;
  clip-path: polygon(
    0 36%, 9% 36%, 9% 45%, 15% 45%, 15% 55%,
    22% 55%, 22% 61%, 31% 61%, 31% 70%,
    42% 70%, 42% 78%, 55% 78%, 55% 71%,
    62% 71%, 62% 63%, 69% 63%, 69% 55%,
    77% 55%, 77% 46%, 83% 46%, 83% 39%,
    91% 39%, 91% 50%, 100% 50%, 100% 100%, 0 100%
  );
}
</style>

<div class="dusk" role="img" aria-label="紫红的天空中，条纹落日沉入深色山谷"></div>

整张小景只用一个空的 `div`。背景是天空，两个伪元素分别画太阳和山脊。把下面三段 CSS 放在一起，再写上 `<div class="dusk"></div>`，就能得到上面的效果。

## 天空的颜色集中在地平线

把最亮的杏黄色放在高度的 78% 附近。山脊会遮掉底部，留下的亮色刚好勾出山谷的轮廓。

```css
.dusk {
  position: relative;
  overflow: hidden;
  aspect-ratio: 2 / 1;
  background: linear-gradient(#382064, #ef527b 46%, #ffbe76 78%);
}
```

## 给太阳留几道缝

用 `border-radius` 得到圆，再叠两层遮罩。第一层保留上半个太阳，第二层每隔 10 像素留一道 3 像素的缝。只要改变两个数字，条纹就会变得更密或更疏。

```css
.dusk::before {
  content: "";
  position: absolute;
  width: 36%;
  aspect-ratio: 1;
  left: 32%;
  top: 16%;
  border-radius: 50%;
  background: linear-gradient(#fffed7, #ffd365);
  mask: linear-gradient(black 46%, transparent 46%),
        repeating-linear-gradient(black 0 7px, transparent 7px 10px);
}
```

## 用台阶勾出山脊

沿着屏幕从左往右走，每遇到一个转折点，先横着走一小段，再垂直向下或向上。交替重复同一个横坐标和纵坐标，就能画出像素画里的台阶。

```css
.dusk::after {
  content: "";
  position: absolute;
  inset: 0;
  background: #21173e;
  clip-path: polygon(
    0 36%, 9% 36%, 9% 45%, 15% 45%, 15% 55%,
    22% 55%, 22% 61%, 31% 61%, 31% 70%,
    42% 70%, 42% 78%, 55% 78%, 55% 71%,
    62% 71%, 62% 63%, 69% 63%, 69% 55%,
    77% 55%, 77% 46%, 83% 46%, 83% 39%,
    91% 39%, 91% 50%, 100% 50%, 100% 100%, 0 100%
  );
}
```

试着把太阳的 `top` 从 16% 改成 32%。山与天空都没动，太阳却沉下去了一截。这是分层画图最有趣的地方，改一个数就能换个时间。
