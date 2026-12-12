# 画布缩放与平移

打开路线图，滚动鼠标放大，按住拖动查看细节。双击恢复全图。

[交互演示与规范](index.html) · [独立逻辑](pan-zoom.js) · [海岛路线组合演示源码](../../../assets/island/demo.js)

传入视口、图形和工具栏控件。图形使用 SVG viewBox，视口裁切溢出内容并设置 touch-action: none。打开后调用返回的适配函数。

![画布缩放与平移](preview.png)
