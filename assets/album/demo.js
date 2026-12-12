document.querySelector('#demo').insertAdjacentHTML(
  'afterbegin',
  `<div class="stage"><button id="expand-demo" title="展开演示" aria-label="展开演示" style="z-index:1"><svg aria-hidden="true"><use href="#expand"/></svg></button>
<svg class="art" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#d5d9fd"/><stop offset=".7" stop-color="#ffe7d2"/></linearGradient></defs>
<path d="M0 0h1200v520H0z" fill="url(#sky)"/><circle cx="120" cy="142" r="61" fill="#ffad75"/>
<path fill="#bab2df" d="M0 268Q210 156 570 282T1200 152V520H0"/>
<path fill="#888dcc" d="M0 233Q240 440 600 354T1200 290V520H0"/>
<path fill="#555998" d="M0 395Q270 280 570 406T1200 340V520H0"/>
<path fill="#353968" d="M0 394Q290 558 600 460T1200 448V520H0"/>
</svg>
<section class="sheet">
<div class="row"><h2>我的相册</h2>
<button class="outline" id="storage" aria-expanded="false" aria-controls="usage" data-icon="storage">存储用量</button>
<button id="actions" aria-expanded="false" aria-haspopup="menu" aria-controls="menu" data-icon="more">更多操作</button></div>
<div class="line"><svg viewBox="0 0 80 80" aria-hidden="true"><path fill="#ffd9c2" d="M0 0h80v80H0z"/><circle cx="26" cy="29" r="15" fill="#ff835f"/><path fill="#7781bd" d="M0 40Q25 55 80 27V80H0"/><path fill="#373963" d="M0 65Q37 37 80 58V80H0"/></svg>
<label><small>相册名称</small><input id="name" maxlength="30" value="落日收藏集" autocomplete="off"></label></div>
</section></div>
<div class="status"><span id="state" role="status"></span><button id="restart" data-icon="reset">重置演示</button></div>
<p>试试移动鼠标。普通信息显示箭头，可点击区域显示手型，输入框显示 I 字光标。</p>
<div class="layer" hidden id="usage" role="region" aria-label="存储用量">
<div class="label">个人空间</div><hr>
<div class="info" tabindex="0" data-tip="共 20 GB，已使用 8.4 GB">剩余空间<span>58%</span></div>
<div class="info" tabindex="0" data-tip="每月 1 日 00:00 重置">本月上传额度<span>剩余 6 GB</span></div>
<hr><button id="unit" data-tip="切换容量的显示单位" data-icon="switch">切换为 MB</button></div>
<div class="layer" hidden id="menu" role="menu" aria-label="更多操作">
<button role="menuitem" data-icon="pin" id="pin" data-tip="让这本相册排在最前面">置顶</button>
<button role="menuitem" data-icon="edit" id="edit" data-tip="修改相册名称">重命名</button>
<hr><button role="menuitem" id="move" data-icon="folder" aria-haspopup="menu" aria-expanded="false" aria-controls="sub">移动到<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>
<hr><button role="menuitem" data-icon="archive" id="archive" data-tip="收起相册，仍可随时恢复">归档</button>
<div class="layer" hidden id="sub" role="menu" aria-label="移动到">
<button role="menuitemradio" data-icon="folder">个人收藏</button>
<button role="menuitemradio" data-icon="folder">旅行记录</button>
<button role="menuitemradio" data-icon="folder">灵感素材</button>
</div>
</div><div id="tip" hidden role="tooltip"></div>
`,
)

const $ = (id) => document.getElementById(id)
const icons = {
  more: 'M4 12h.1M12 12h.1M20 12h.1',
  storage: 'M3 14 6 5h12l3 9v5H3zM3 14h18M7 17h1m3 0h1',
  reset: 'M4 4v6h6M4 10a8.5 8.5 0 1 1 2 8',
  pin: 'M15 3l6 6-3 1-5 5-1 5-8-8 5-1 5-5zM8 16l-5 5',
  edit: 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
  folder: 'M2 6h8l2 2h10v12H2z',
  archive: 'M3 4h18v5H3zM5 9v11h14V9m-8 4h3',
  switch: 'M3 8h17l-4-4M21 16H4l4 4',
}
document.querySelectorAll('[data-icon]').forEach((b) => {
  b.insertAdjacentHTML(
    'afterbegin',
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
      icons[b.dataset.icon] +
      '"/></svg>',
  )
  if (b.dataset.icon === 'more') b.firstChild.style.strokeWidth = 4
})
const menu = $('menu'),
  sub = $('sub'),
  usage = $('usage'),
  move = $('move'),
  tip = $('tip')
function place(box, target, side) {
  const r = target.getBoundingClientRect(),
    w = box.offsetWidth,
    h = box.offsetHeight
  let left = side ? r.right + 10 : r.left,
    top = side ? r.top + (box === tip ? (r.height - h) / 2 : -7) : r.bottom + 8
  if (left + w > innerWidth - 10) left = side ? r.left - w - 10 : r.right - w
  if (!side && top + h > innerHeight - 10 && r.top > h + 16) top = r.top - h - 8
  box.style.left = Math.max(10, Math.min(left, innerWidth - w - 10)) + 'px'
  box.style.top = Math.max(10, Math.min(top, innerHeight - h - 10)) + 'px'
}

const hideTip = bindTooltip($('demo'), tip, place, () => !sub.hidden)
const hideSub = bindSubmenu(move, sub, place, hideTip)
const closeMenu = bindPopover($('actions'), menu, {
  place,
  beforeOpen: () => closeUsage(false),
  onClose: () => {
    hideTip()
    hideSub()
  },
})
const closeUsage = bindPopover($('storage'), usage, {
  place,
  beforeOpen: () => closeMenu(false),
  onClose: hideTip,
})
bindMenu(menu, hideSub)
bindMenu(sub, () => {})
document.addEventListener('keydown', (event) => {
  if (
    event.key === 'Tab' &&
    [$('actions'), $('storage')].includes(event.target) &&
    (!menu.hidden || !usage.hidden)
  ) {
    event.preventDefault()
    const panel = menu.hidden ? usage : menu
    if (event.shiftKey) {
      closeUsage(true)
      closeMenu(true)
    } else panel.querySelector('button,.info').focus()
  }

  if (
    event.key === 'Escape' &&
    !event.defaultPrevented &&
    (!usage.hidden || !menu.hidden)
  ) {
    event.preventDefault()
    if (!sub.hidden) {
      hideSub()
      move.focus()
    } else if (!usage.hidden) closeUsage(true)
    else closeMenu(true)
  }
})
let pinned = false,
  archived = false,
  folder = '个人收藏',
  mb = false
function render() {
  $('state').textContent =
    '所在分组 · ' +
    folder +
    (pinned ? '　已置顶' : '') +
    (archived ? '　已归档' : '')
  $('pin').lastChild.textContent = pinned ? '取消置顶' : '置顶'
  $('pin').dataset.tip = pinned ? '恢复原来的排序' : '让这本相册排在最前面'
  $('archive').lastChild.textContent = archived ? '恢复相册' : '归档'
  $('archive').dataset.tip = archived
    ? '将相册放回原来的分组'
    : '收起相册，仍可随时恢复'
  $('unit').lastChild.textContent = mb ? '切换为 GB' : '切换为 MB'
  usage.querySelectorAll('span')[1].textContent = mb
    ? '剩余 6,000 MB'
    : '剩余 6 GB'
  for (const item of sub.children)
    item.setAttribute('aria-checked', String(item.textContent === folder))
}
$('unit').onclick = () => {
  mb = !mb
  render()
  hideTip()
}
$('edit').onclick = () => {
  closeMenu(false)
  $('name').select()
  $('name').focus()
}
$('archive').onclick = () => {
  archived = !archived
  closeMenu(true)
  render()
}
$('pin').onclick = () => {
  pinned = !pinned
  closeMenu(true)
  render()
}
for (const item of sub.children)
  item.onclick = () => {
    folder = item.textContent
    closeMenu(true)
    render()
  }
$('restart').onclick = () => {
  pinned = archived = mb = false
  folder = '个人收藏'
  $('name').value = '落日收藏集'
  render()
}
render()
