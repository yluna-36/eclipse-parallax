# 让光，暂时退场

先让光线暗下来，再想想，刚才替你挡住太阳的东西还挡住了什么？

[**在线体验 ↗**](https://yluna-36.github.io/moon/)　·　[更多作品](https://github.com/yluna-36)

[![让光，暂时退场预览](preview.png)](https://yluna-36.github.io/moon/)

拖动天空，或聚焦画面后按方向键。按住 Shift 可以微调。找不到方向时，试试 **借一点线索**。

## 从观察位置到谜题

[geometry.mjs](geometry.mjs) 根据视角计算两个天体的视半径和角距离，再用圆盘相交面积估算太阳的遮挡比例。稳定遮住 95% 以上并停留 650 毫秒，星图才会显影。

[constellation.mjs](constellation.mjs) 从观察点向每颗星发射射线，判断在到达星星前是否先碰到天体。于是转动同一片天空就能改变可拾取的星。天体尺寸和距离为交互效果设计。

[renderer.mjs](renderer.mjs) 使用 WebGL 绘制天体和日冕，无法初始化时回退到 Canvas 2D。上图来自 Canvas 版。本地浏览器只记录是否解开过谜题。

## 本地启动

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，打开 [本地页面](http://127.0.0.1:8000/)。ES 模块需要通过 HTTP 载入。

运行 `node test.mjs` 检查圆盘重合、射线遮挡和星星拾取条件。测试只用 Node.js 内置模块。
