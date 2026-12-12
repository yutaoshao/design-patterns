# 交互图鉴

[在线体验](https://yutaoshao.github.io/design-patterns/) · [产品定位](docs/PRODUCT.md) · [展示约定](docs/DESIGN.md)

一本可以动手试的中文交互设计作品集。每件作品包含独立演示、交互规范和可复用的实现。下载仓库后，直接用浏览器打开 `index.html`，无需安装和构建。

[![刷新反馈演示，点击刷新更换色卡和整幅风景的配色](patterns/feedback/refresh/preview.png)](https://yutaoshao.github.io/design-patterns/)

## 作品目录

| 分类 | 交互 | 实现 |
| --- | --- | --- |
| 操作反馈 | [刷新反馈](https://yutaoshao.github.io/design-patterns/patterns/feedback/refresh/) | [使用说明和源码](patterns/feedback/refresh/) |
| 导航与进度 | [进度折叠](patterns/navigation/progress-disclosure/index.html) | [使用说明和源码](patterns/navigation/progress-disclosure/) |
| 表单与输入 | [表单分组](patterns/forms/field-group/index.html) | [使用说明和源码](patterns/forms/field-group/) |
| 操作反馈 | [提交反馈](patterns/feedback/submit-feedback/index.html) | [使用说明和源码](patterns/feedback/submit-feedback/) |
| 表单与输入 | [输入显隐与清空](patterns/forms/input-visibility/index.html) | [使用说明和源码](patterns/forms/input-visibility/) |
| 数据展示 | [宽表横滚](patterns/data/wide-table/index.html) | [使用说明和源码](patterns/data/wide-table/) |
| 弹窗与浮层 | [弹窗缩放过渡](patterns/dialogs/zoom/index.html) | [使用说明和源码](patterns/dialogs/zoom/) |
| 弹窗与浮层 | [遮罩点击关闭](patterns/dialogs/backdrop/index.html) | [使用说明和源码](patterns/dialogs/backdrop/) |
| 画布与图形 | [画布缩放与平移](patterns/canvas/pan-zoom/index.html) | [使用说明和源码](patterns/canvas/pan-zoom/) |

## 如何收录

1. 在 `patterns/<分类>/<名称>/` 新建独立目录。目录名用英文小写，多词用短横线连接。共用的站点样式、脚本和图标放在 `assets/`。
2. 用 `index.html` 展示操作和规范。可复用的逻辑单独存放，演示数据与接线放在 `demo.js`，示例样式放在 `demo.css`。补充 `preview.png` 和简短的接入说明。
3. 在 [作品索引](assets/catalog.js) 的数组中登记路径、名称、分类和检索词，同步更新上表。根目录首页直接打开首件作品。
4. 使用原创或有明确再分发授权的素材、虚构场景与数据。确认离线可运行，在 1366 和 1920 像素宽度下验证操作、失败恢复、键盘、主题、搜索和减少动态效果。

## 许可

[MIT](LICENSE)
