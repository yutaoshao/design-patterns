const patterns = [
  {
    path: 'feedback/refresh',
    title: '刷新反馈',
    category: '操作反馈',
    keywords: '加载 轻提示 loading refresh toast message',
  },
  {
    path: 'navigation/progress-disclosure',
    title: '进度折叠',
    category: '导航与进度',
    keywords: '步骤 折叠 当前 进度 progress disclosure',
  },
  {
    path: 'forms/field-group',
    title: '表单分组',
    category: '表单与输入',
    keywords: '表单 分组 禁用 校验 开关 fieldset field group',
  },
  {
    path: 'feedback/submit-feedback',
    title: '提交反馈',
    category: '操作反馈',
    keywords: '提交 保存 等待 重试 成功 失败 submit success pending',
  },
  {
    path: 'forms/input-visibility',
    title: '输入显隐与清空',
    category: '表单与输入',
    keywords: '输入 密码 显隐 清空 短码 password reveal clear',
  },
  {
    path: 'data/wide-table',
    title: '宽表横滚',
    category: '数据展示',
    keywords: '表格 横滚 固定列 末列 table scroll sticky',
  },
  {
    path: 'dialogs/zoom',
    title: '弹窗缩放过渡',
    category: '弹窗与浮层',
    keywords: '动效 渐显 动画 modal zoom transition',
  },
  {
    path: 'dialogs/backdrop',
    title: '遮罩点击关闭',
    category: '弹窗与浮层',
    keywords: '模态框 点击外部 关闭 mask dismiss backdrop',
  },
  {
    path: 'canvas/pan-zoom',
    title: '画布缩放与平移',
    category: '画布与图形',
    keywords: '放大 拖拽 拖动 平移 滚轮 路线图 海岛 组合 pan zoom',
  },
]

const catalog = document.querySelector('#catalog')
const search = catalog.querySelector('input')
const empty = catalog.querySelector('p')
const root = new URL('../', document.currentScript.src)

const entries = patterns.map(({ path, title, category, keywords }) => {
  const link = document.createElement('a')
  link.href = new URL('patterns/' + path + '/index.html', root)
  link.dataset.tags = [title, category, keywords].join(' ').toLowerCase()
  const icon = new Image(22, 22)
  icon.src = new URL('assets/mark.svg', root)
  icon.alt = ''
  const label = document.createElement('span')
  label.textContent = category
  link.append(icon, title, label)
  link.onclick = event => {
    if (link.pathname === location.pathname) event.preventDefault()
    catalog.close()
  }
  empty.before(link)
  return link
})

function filterEntries() {
  const term = search.value.trim().toLowerCase()
  for (const entry of entries) entry.hidden = !entry.dataset.tags.includes(term)
  empty.hidden = entries.some(entry => !entry.hidden)
}
search.oninput = filterEntries
catalog.onclose = () => {
  search.value = ''
  filterEntries()
}
