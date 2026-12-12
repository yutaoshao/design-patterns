# 交互图鉴 · Design Patterns

用自己的话描述你想要的效果，让 AI 编程助手查找做法、适配你的项目，再逐项验证。你可以先在 [交互图鉴](https://yutaoshao.github.io/design-patterns/) 里亲手试一遍，不需要知道动画或组件叫什么。

## 复制给 AI

把最后一行换成你的需求。使用本地副本时，也可以直接让助手读取仓库根目录的 `llms.txt`。

```text
请读取 https://yutaoshao.github.io/design-patterns/llms.txt
用我的描述查找相关模式，打开匹配的 Markdown 规范，检查适用和不适用的情况。
先用日常语言说明准备采用的交互。遵循我项目里的组件、样式和操作约定。
如果我要求统一风格，请先读取索引中的「基础设计规范」，采用极简中性主题。
按各自的验收清单验证，告诉我如何体验、哪些已经通过、哪些还没有验证。

我的需求是点按钮后弹出一张图，可以放大拖动，点灰色区域就关掉。
```

这个例子可以组合「弹窗缩放过渡」「画布缩放与平移」「遮罩点击关闭」。例如，拖动图片时在窗外松手，图片应保持打开。若助手无法联网，可直接附上[完整规范](llms-full.txt)。

[在线索引](https://yutaoshao.github.io/design-patterns/llms.txt) · [完整规范](https://yutaoshao.github.io/design-patterns/llms-full.txt) · [Agent 接入指南](docs/integration.md)

[基础设计规范（极简中性）](docs/DESIGN.md) 定义浅色和深色主题、排版、留白、图标与状态反馈。可以直接告诉 AI「按图鉴的极简中性规范统一这个页面」。只借用交互时，保留项目现有的视觉风格。

## 按需求找示例

点击名称在线体验。下载后直接打开根目录的 `index.html`，在首页按关键词或分类筛选。浏览示例无需联网或安装依赖。

- [设计基础](foundations.html) 可以复制色值、调节间距并对比动效。
- 在侧栏切换模式，或按 ⌘ K / Ctrl K 搜索。详情页可查看交互规范、参考代码和 AI 接入提示词。
- [AI 接入指南](ai.html) 支持选择模式、填写需求和复制提示词。输入只在本页处理，不会自动发送给模型。

<!-- patterns:start -->

| 分类 | 演示 | 我想要的效果 | 本地文档 |
| --- | --- | --- | --- |
| 画布与图形 | [画布缩放与平移](https://yutaoshao.github.io/design-patterns/patterns/canvas/pan-zoom/) | 我想滚轮放大路线图，再拖到其他地方看细节，最后能一键恢复全图。 | [规范与源码](patterns/canvas/pan-zoom/README.md) |
| 数据展示 | [宽表横滚](https://yutaoshao.github.io/design-patterns/patterns/data/wide-table/) | 表格太宽了，我想左右翻看数据，还能一直看见每一行的名字。 | [规范与源码](patterns/data/wide-table/README.md) |
| 弹窗与浮层 | [遮罩点击关闭](https://yutaoshao.github.io/design-patterns/patterns/dialogs/backdrop/) | 我想点窗口外面的灰色区域就退出，但拖图片时手滑到外面也别关掉。 | [规范与源码](patterns/dialogs/backdrop/README.md) |
| 弹窗与浮层 | [弹窗缩放过渡](https://yutaoshao.github.io/design-patterns/patterns/dialogs/zoom/) | 我点查看时，希望窗口像从按钮里打开，关掉时再收回去。 | [规范与源码](patterns/dialogs/zoom/README.md) |
| 操作反馈 | [悬停反馈](https://yutaoshao.github.io/design-patterns/patterns/feedback/hover-states/) | 我想让鼠标移到文件夹时出现编辑和更多按钮，移到图标时只加深图标，移到蓝色链接时显示虚线和目标地址。 | [规范与源码](patterns/feedback/hover-states/README.md) |
| 操作反馈 | [刷新反馈](https://yutaoshao.github.io/design-patterns/patterns/feedback/refresh/) | 我点刷新后，想看到按钮转圈，知道更新真的完成了，失败也能再试一次。 | [规范与源码](patterns/feedback/refresh/README.md) |
| 操作反馈 | [提交反馈](https://yutaoshao.github.io/design-patterns/patterns/feedback/submit-feedback/) | 我点保存以后，想知道系统正在处理还是已经保存，出错时也不用重填。 | [规范与源码](patterns/feedback/submit-feedback/README.md) |
| 表单与输入 | [表单分组](https://yutaoshao.github.io/design-patterns/patterns/forms/field-group/) | 我关闭一个设置时，想让下面的选项一起停用，重新打开还能接着填写。 | [规范与源码](patterns/forms/field-group/README.md) |
| 表单与输入 | [输入显隐与清空](https://yutaoshao.github.io/design-patterns/patterns/forms/input-visibility/) | 我想临时看一下输的短码，输错时可以一键清空后直接重输。 | [规范与源码](patterns/forms/input-visibility/README.md) |
| 导航与进度 | [进度折叠](https://yutaoshao.github.io/design-patterns/patterns/navigation/progress-disclosure/) | 我想一眼知道现在做到哪一步，有需要时再展开看完整流程。 | [规范与源码](patterns/navigation/progress-disclosure/README.md) |
| 浮层与菜单 | [操作菜单](https://yutaoshao.github.io/design-patterns/patterns/overlays/menu/) | 我想把几项操作收进一个小菜单，图标旁只放一行字。 | [规范与源码](patterns/overlays/menu/README.md) |
| 浮层与菜单 | [信息浮层](https://yutaoshao.github.io/design-patterns/patterns/overlays/popover/) | 我想点一下查看剩余额度，点外面就收起来。 | [规范与源码](patterns/overlays/popover/README.md) |
| 浮层与菜单 | [级联菜单](https://yutaoshao.github.io/design-patterns/patterns/overlays/submenu/) | 我希望鼠标移到右箭头就展开下一层，斜着移过去也别消失。 | [规范与源码](patterns/overlays/submenu/README.md) |
| 浮层与菜单 | [悬停提示](https://yutaoshao.github.io/design-patterns/patterns/overlays/tooltip/) | 我想把鼠标移到一行上，看看按钮用途或额度什么时候重置。 | [规范与源码](patterns/overlays/tooltip/README.md) |
<!-- patterns:end -->

## 维护与收录

使用 Python 3.9+ 标准库和 Git。首次克隆后，在本仓库执行一次以下命令。如果已有 Git 钩子，请将 `.githooks/pre-commit` 的调用合并到现有流程，保留原有钩子。

```sh
git config --local core.hooksPath .githooks
```

1. 参考 [刷新反馈](patterns/feedback/refresh/README.md)，在 `patterns/<分类>/<名称>/` 新建目录。用小写英文和短横线命名。编写 README、独立实现、演示页面与脚本，提供预览图。只使用虚构数据和允许公开的素材。
2. 公共视觉规则维护在 `docs/DESIGN.md`，生成器会同步到 AI 入口和完整文档。以条目的 README 为规范正文。保留示例的标题、单行引用、四个元数据字段和七个章节。ID 对应目录。交互规范逐行使用 `- **短标签** 纯文本规则`。相关资源使用相对路径的 Markdown 链接，包含页面、实现、预览图和关联模式。
3. 复用已有页面结构，保留 `data-page="pattern"`、`#spec` 内的 `<dl>`、三个详情标签和公共脚本。首页、侧栏和 AI 选择器共用生成的目录。微型预览按目录名在 `assets/minis.js` 和 `assets/minis.css` 维护，未定制时显示通用入口。运行 `python3 scripts/generate.py` 预览生成结果，检查目录搜索、键盘、深浅主题、减少动态效果及 1366 和 1920 像素下的行为。
4. 暂存条目的完整文件。启用钩子后，提交会从暂存区自动更新两份 AI 文档、本站目录、离线样式示例（assets/reference.js）、上表和对应页面的交互规范。生成区域不要手改。存在冲突的未暂存编辑时会停止提交。
5. 使用 `python3 scripts/generate.py --check` 检查一致性，用 `python3 scripts/test_generation.py` 在临时仓库验证真实提交。GitHub Actions 在推送和拉取请求时复查，不代写提交。网页编辑或未安装钩子的环境需要先运行生成命令并提交产物。

[产品定位](docs/PRODUCT.md) · [MIT 许可证](LICENSE)
