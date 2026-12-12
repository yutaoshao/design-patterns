# 刷新反馈

[在线体验](https://yutaoshao.github.io/design-patterns/patterns/feedback/refresh/) · [独立逻辑](refresh.js) · [演示脚本](demo.js) · [样式](demo.css)

点击色卡上的「刷新」切换配色。把响应时间调长，试试连续点击。开启「模拟失败」后再次刷新，观察旧内容是否保留。演示只切换本地数据。

在「交互规范」中复制行为说明，或在「参考代码」中复制 `bindRefresh`。将它接到自己的页面时，使用原生的 `<button type="button">`，在按钮中放入 SVG 图标，并引入页面展示的动效 CSS。

- `load()` 异步返回新数据。业务失败时抛出异常，避免错误地显示成功。
- `render(data)` 同步更新视图，确认新数据有效后再替换旧内容。
- `notify(state, message, error?)` 接收 `busy`、`success` 或 `error`。向用户展示简短的可操作提示，保留异常供诊断。

点击画面右上角的「展开演示」铺满窗口，按 Esc 退出。浏览器可能会限制本地文件的剪贴板权限。复制被拒绝时，页面会选中对应内容供手动复制。
