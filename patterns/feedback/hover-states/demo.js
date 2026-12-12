;(() => {
  const $ = (id) => document.getElementById(id)
  source.textContent = $('hover-css').textContent.trim()
  $('copy-code').onclick = () => copy(source.textContent, source, '已复制 CSS')
  if (location.protocol === 'file:')
    $('web').href = 'https://yutaoshao.github.io/design-patterns/'
  const original = [
    [
      '海岛旅行',
      '海风与日落',
      '沿着海边走到灯塔，记下了日落前最后一抹橙色。',
      '灯塔手记.md',
      '傍晚六点，灯塔亮起来了。海水从青绿变成了深蓝。',
    ],
    [
      '周末散步',
      '穿过青苔小径',
      '雨停之后，沿着林间的步道，听见了远处的溪水声。',
      '林间路线.md',
      '从木桥出发，经过两段石阶，绕过杉树林就到溪边。',
    ],
    [
      '阅读清单',
      '读一本关于颜色的书',
      '喜欢书里把颜色比作天气的那一段，想留给下个晴天。',
      '阅读摘录.md',
      '今天的新发现是把冷色和暖色并排，画面会更有层次。',
    ],
    [
      '灵感收藏',
      '给夏天留一页',
      '收集夏天的颜色，从青柠、白桃和海盐开始。',
      '夏日色卡.md',
      '白桃色做亮部，海盐蓝铺底，再加一小块青柠绿。',
    ],
  ]
  const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'
  const menu = $('more'),
    list = $('folders'),
    tip = $('tip')
  let notes,
    current,
    owner,
    hideTip = () => {},
    editing
  function place(box, target) {
    const r = target.getBoundingClientRect(),
      w = box.offsetWidth,
      h = box.offsetHeight
    const top = r.bottom + h + 12 < innerHeight ? r.bottom + 8 : r.top - h - 8
    box.style.left =
      Math.max(8, Math.min(innerWidth - w - 8, r.left + (r.width - w) / 2)) +
      'px'
    box.style.top = Math.max(8, top) + 'px'
  }
  function closeMenu(restore = false) {
    if (!owner) return
    const btn = owner.more
    btn.setAttribute('aria-expanded', false)
    owner.row.classList.remove('open')
    menu.hidden = true
    owner = null
    if (restore) btn.focus()
  }
  function rename(n) {
    closeMenu()
    const input = document.createElement('input')
    input.id = 'rename'
    input.value = n.name
    input.maxLength = 18
    input.setAttribute('aria-label', '文件夹名称')
    n.row.replaceChildren(input)
    editing = input
    input.focus()
    input.select()
    function finish(save, restore = true) {
      if (editing !== input) return
      editing = null
      if (save && input.value.trim()) n.name = input.value.trim()
      n.row.replaceChildren(n.main, n.edit, n.more)
      render()
      if (restore) n.main.focus({ preventScroll: true })
      $('notice').textContent =
        save && input.value.trim() ? '名称已更新' : '已取消修改'
    }
    input.onblur = () => finish(false, false)
    input.onkeydown = (e) => {
      if (e.isComposing) return
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        finish(e.key === 'Enter')
      }
    }
    $('notice').textContent = '按 Enter 保存，按 Esc 取消。'
  }
  function make(values, i) {
    const [name, title, intro, file, content] = values
    const row = document.createElement('div')
    row.className = 'folder'
    row.innerHTML =
      '<button class="main" data-kind="整行悬停" data-note="行背景变深，右边露出编辑和更多操作。">' +
      icon('folder') +
      '<span></span></button><button class="action" data-tip="重命名" data-kind="行内图标" data-note="保留行背景，仅加深铅笔图标。">' +
      icon('pen') +
      '</button><button class="action" data-kind="行内图标" data-note="保留行背景，仅加深更多图标。" aria-controls="more" aria-expanded="false" data-tip="更多操作">' +
      icon('dots') +
      '</button>'
    const [main, edit, more] = row.children
    const n = { name, title, intro, file, content, row, main, edit, more, i }
    main.onclick = () => {
      current = n
      render()
      $('notice').textContent = ''
    }
    edit.onclick = () => rename(n)
    more.onclick = (e) => {
      const repeat = owner === n
      closeMenu()
      hideTip()
      if (repeat) return
      owner = n
      menu.hidden = false
      row.classList.add('open')
      more.setAttribute('aria-expanded', true)
      $('pin').innerHTML = icon('pinIcon') + (n.pinned ? '取消置顶' : '置顶')
      place(menu, more)
      if (!e.detail) $('pin').focus()
    }
    list.append(row)
    return n
  }
  function render() {
    for (const n of notes) {
      n.main.querySelector('span').textContent = n.name
      n.main
        .querySelector('use')
        .setAttribute('href', n.pinned ? '#pinIcon' : '#folder')
      n.main.setAttribute('aria-current', n === current)
      n.edit.setAttribute('aria-label', '重命名' + n.name)
      n.more.setAttribute('aria-label', n.name + '的更多操作')
    }
    $('title').textContent = current.title
    $('intro').textContent = current.intro
    $('local').textContent = current.file
    $('local').dataset.tip =
      '示例路径 · 笔记 / ' + current.name + ' / ' + current.file
    $('web').dataset.tip = $('web').href
    $('cover').style.filter = 'hue-rotate(' + current.i * 70 + 'deg)'
    $('star').innerHTML = icon('starIcon') + (current.star ? '已收藏' : '收藏')
    $('star').setAttribute('aria-pressed', !!current.star)
    $('read').textContent = current.read ? '标为未读' : '标为已读'
    $('history').hidden = !current.expanded
    $('record').setAttribute('aria-expanded', !!current.expanded)
  }
  function explain(el) {
    $('live').replaceChildren()
    const b = document.createElement('b')
    b.textContent = el?.dataset.kind || '悬停观察'
    $('live').append(
      b,
      el?.dataset.note || '移动鼠标或用 Tab 切换焦点，查看这里的说明。',
    )
  }
  function reset() {
    closeMenu()
    hideTip()
    list.replaceChildren()
    notes = original.map(make)
    current = notes[0]
    render()
    explain()
    $('notice').textContent = ''
    document.documentElement.classList.remove('slow')
    $('slow').setAttribute('aria-pressed', false)
    $('slow').textContent = '慢放反馈'
    hideTip = bindTooltip(
      $('demo'),
      tip,
      place,
      () => !!owner || !!editing || $('preview').open,
    )
  }
  $('star').onclick = () => {
    current.star = !current.star
    render()
  }
  $('read').onclick = () => {
    current.read = !current.read
    render()
  }
  $('record').onclick = () => {
    current.expanded = !current.expanded
    render()
  }
  $('pin').onclick = () => {
    const n = owner
    n.pinned = !n.pinned
    closeMenu()
    for (const x of [...notes].sort(
      (a, b) => Number(!!b.pinned) - Number(!!a.pinned),
    ))
      list.append(x.row)
    n.main.focus()
    $('notice').textContent = n.name + (n.pinned ? '已置顶' : '已取消置顶')
  }
  $('change').onclick = () => rename(owner)
  $('local').onclick = (e) => {
    e.preventDefault()
    $('fileTitle').textContent = current.file
    $('content').textContent = current.content
    $('preview').showModal()
    hideTip()
  }
  const preview = $('preview')
  function outside(e) {
    const { left, top, right, bottom } = preview.getBoundingClientRect()
    return (
      e.target === preview &&
      (e.clientX < left ||
        e.clientX > right ||
        e.clientY < top ||
        e.clientY > bottom)
    )
  }
  let startedOutside = false
  preview.onpointerdown = (e) => {
    startedOutside = outside(e)
  }
  preview.onclick = (e) => {
    if (startedOutside && outside(e)) preview.close()
    startedOutside = false
  }
  $('preview').onclose = hideTip
  $('done').onclick = () => $('preview').close()
  $('slow').onclick = () => {
    const slow = document.documentElement.classList.toggle('slow')
    $('slow').setAttribute('aria-pressed', slow)
    $('slow').textContent = slow ? '恢复速度' : '慢放反馈'
  }
  $('reset').onclick = reset
  for (const type of ['pointerover', 'focusin'])
    document.addEventListener(type, (e) => {
      const target = e.target.closest('[data-kind]')
      if (target) explain(target)
      if (
        owner &&
        !menu.contains(e.target) &&
        e.target !== owner.more &&
        type === 'focusin'
      )
        closeMenu()
    })
  document.addEventListener('pointerdown', (e) => {
    if (owner && !menu.contains(e.target) && !owner.more.contains(e.target))
      closeMenu()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu(true)
      hideTip()
    }
    if (owner && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      ;(e.target === $('pin') ? $('change') : $('pin')).focus()
    }
  })
  for (const type of ['scroll', 'resize'])
    window.addEventListener(type, () => {
      closeMenu()
      hideTip()
    })
  reset()
})()
