const patterns = [
  {
    "path": "canvas/pan-zoom",
    "title": "画布缩放与平移",
    "category": "画布与图形",
    "keywords": "放大 缩小 拖拽 拖动 平移 滚轮 路线图 海岛 组合 恢复全图 大图 查看图片 pan zoom pan and zoom 我想滚轮放大路线图，再拖到其他地方看细节，最后能一键恢复全图。"
  },
  {
    "path": "data/wide-table",
    "title": "宽表横滚",
    "category": "数据展示",
    "keywords": "表格 横滚 固定列 末列 左右滚动 首列 识别字段 table scroll sticky horizontal table scrolling 表格太宽了，我想左右翻看数据，还能一直看见每一行的名字。"
  },
  {
    "path": "dialogs/backdrop",
    "title": "遮罩点击关闭",
    "category": "弹窗与浮层",
    "keywords": "模态框 点击外部 关闭 遮罩 拖动误关闭 esc 灰色区域 mask dismiss backdrop light dismiss 我想点窗口外面的灰色区域就退出，但拖图片时手滑到外面也别关掉。"
  },
  {
    "path": "dialogs/zoom",
    "title": "弹窗缩放过渡",
    "category": "弹窗与浮层",
    "keywords": "弹窗 缩放 渐显 动效 动画 按钮展开 收回 模态框 modal zoom transition 我点查看时，希望窗口像从按钮里打开，关掉时再收回去。"
  },
  {
    "path": "feedback/hover-states",
    "title": "悬停反馈",
    "category": "操作反馈",
    "keywords": "鼠标移入 悬浮高亮 背景加深 按钮阴影 行内操作 显示编辑 更多按钮 图标变深 虚线下划线 文件路径 网址提示 文字按钮 展开箭头 键盘焦点 hover focus-within hover states 我想让鼠标移到文件夹时出现编辑和更多按钮，移到图标时只加深图标，移到蓝色链接时显示虚线和目标地址。"
  },
  {
    "path": "feedback/refresh",
    "title": "刷新反馈",
    "category": "操作反馈",
    "keywords": "刷新 手动刷新 重新加载 加载 转圈 防重复点击 成功提示 轻提示 loading refresh toast message refresh feedback 我点刷新后，想看到按钮转圈，知道更新真的完成了，失败也能再试一次。"
  },
  {
    "path": "feedback/submit-feedback",
    "title": "提交反馈",
    "category": "操作反馈",
    "keywords": "提交 保存 等待 重试 成功 失败 防重复提交 表单 进度 submit success pending submit feedback 我点保存以后，想知道系统正在处理还是已经保存，出错时也不用重填。"
  },
  {
    "path": "forms/field-group",
    "title": "表单分组",
    "category": "表单与输入",
    "keywords": "表单 分组 禁用 校验 开关 保留原值 动态必填 不参与提交 fieldset field group 我关闭一个设置时，想让下面的选项一起停用，重新打开还能接着填写。"
  },
  {
    "path": "forms/input-visibility",
    "title": "输入显隐与清空",
    "category": "表单与输入",
    "keywords": "输入 密码 显隐 清空 短码 显示 隐藏 一键重输 password reveal clear input visibility and clear 我想临时看一下输的短码，输错时可以一键清空后直接重输。"
  },
  {
    "path": "navigation/progress-disclosure",
    "title": "进度折叠",
    "category": "导航与进度",
    "keywords": "步骤 折叠 当前 进度 展开 收起 多步骤 任务状态 progress disclosure 我想一眼知道现在做到哪一步，有需要时再展开看完整流程。"
  },
  {
    "path": "overlays/menu",
    "title": "操作菜单",
    "category": "浮层与菜单",
    "keywords": "下拉菜单 更多操作 图标 分组 分隔线 dropdown menu action menu 我想把几项操作收进一个小菜单，图标旁只放一行字。"
  },
  {
    "path": "overlays/popover",
    "title": "信息浮层",
    "category": "浮层与菜单",
    "keywords": "用量 额度 气泡卡片 小窗口 非模态 弹出框 popover 我想点一下查看剩余额度，点外面就收起来。"
  },
  {
    "path": "overlays/submenu",
    "title": "级联菜单",
    "category": "浮层与菜单",
    "keywords": "子菜单 二级菜单 移动到 多级菜单 右箭头 submenu cascading cascading menu 我希望鼠标移到右箭头就展开下一层，斜着移过去也别消失。"
  },
  {
    "path": "overlays/tooltip",
    "title": "悬停提示",
    "category": "浮层与菜单",
    "keywords": "辅助描述 黑色气泡 鼠标悬浮 补充信息 hover tooltip 我想把鼠标移到一行上，看看按钮用途或额度什么时候重置。"
  }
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
