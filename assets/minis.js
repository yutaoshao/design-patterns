;(() => {
  const paths = {
    refresh: 'M20 11a8 8 0 1 0-2.3 6M20 4v7h-7',
    check: 'm5 12 4 4L19 6',
    folder:
      'M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    pencil: 'm4 15 11-11 4 4L8 19l-5 2 1-6Zm8-8 4 4',
    dots: 'M5 12h.1M12 12h.1M19 12h.1',
    pin: 'm14 3 7 7-4 1-4 4-1 4-8-8 4-1 4-4 2-3ZM8 16l-5 5',
    move: 'M4 6h12m-3-3 3 3-3 3M20 18H8m3-3-3 3 3 3',
    archive: 'M3 5h18v5H3zM5 10v10h14V10m-9 4h4',
    chevron: 'm10 6 6 6-6 6',
    down: 'm5 9 7 7 7-7',
    close: 'm6 6 12 12M18 6 6 18',
    eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    plus: 'M12 5v14M5 12h14',
  }

  const icon = (name) =>
    '<svg viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>'
  const action = (label, glyph, primary = false) =>
    '<span class="mini-action' +
    (primary ? ' mini-primary' : '') +
    '">' +
    (glyph ? icon(glyph) : '') +
    label +
    '</span>'
  const menuRow = (label, glyph, extra = '') =>
    '<span class="mini-menu-row">' + icon(glyph) + label + extra + '</span>'
  const list = (lines) =>
    '<div class="mini-menu mini-surface">' + lines.join('') + '</div>'
  const ellipsis = icon('dots')
  const arrow = '<span class="mini-end">' + icon('chevron') + '</span>'

  const previews = {
    refresh: () =>
      '<div class="mini-surface mini-refresh-card"><div class="mini-head"><b>最近活动</b>' +
      action('刷新', 'refresh') +
      '</div><div class="mini-line"></div>' +
      '<span class="mini-status"><i></i>刚刚更新</span></div>',
    'submit-feedback': () =>
      '<div class="mini-surface mini-submit-card"><b>通知设置</b>' +
      '<div class="mini-input">每周摘要<i class="mini-toggle"></i></div>' +
      '<div class="mini-head mini-submit-actions"><span class="mini-success">' +
      icon('check') +
      '已保存</span>' +
      action('保存更改', null, true) +
      '</div></div>',
    'hover-states': () =>
      '<div class="mini-hover-list">' +
      menuRow('旅行手记', 'folder') +
      menuRow(
        '灵感收藏',
        'folder',
        '<span class="mini-end mini-reveal">' +
          icon('pencil') +
          ellipsis +
          '</span>',
      ) +
      menuRow('阅读清单', 'folder') +
      '</div>',
    menu: () =>
      '<div class="mini-context">' +
      action('', 'dots') +
      list([
        menuRow('置顶', 'pin'),
        menuRow('重命名', 'pencil'),
        menuRow('归档', 'archive'),
      ]) +
      '</div>',
    popover: () =>
      '<div class="mini-popover">' +
      action('存储用量', 'down') +
      '<div class="mini-surface mini-usage"><div class="mini-head"><b>存储空间</b><span>58%</span></div>' +
      '<i class="mini-meter"></i><span class="mini-muted">剩余 8.4 GB</span></div></div>',
    submenu: () =>
      '<div class="mini-cascade">' +
      list([
        menuRow('置顶', 'pin'),
        menuRow('移动到', 'move', arrow),
        menuRow('归档', 'archive'),
      ]) +
      list([menuRow('个人收藏', 'folder'), menuRow('旅行记录', 'folder')]) +
      '</div>',
    tooltip: () =>
      '<div class="mini-tooltips"><div class="mini-surface mini-usage">' +
      '<div class="mini-head"><b>本周额度</b><span>58%</span></div><i class="mini-meter"></i></div>' +
      '<span class="mini-tip">周一 09:00 重置</span></div>',
    'pan-zoom': () =>
      '<div class="mini-map mini-surface"><div class="mini-map-route">' +
      '<i></i><i></i><i></i></div><span class="mini-map-tools">' +
      icon('plus') +
      '125%</span></div>',
    backdrop: () =>
      '<div class="mini-mock-page mini-backdrop"><i></i><i></i><div class="mini-surface mini-modal">' +
      '<div class="mini-head"><b>图片预览</b>' +
      icon('close') +
      '</div>' +
      '<div class="mini-placeholder"></div></div></div>',
    zoom: () =>
      '<div class="mini-mock-page mini-zoom">' +
      action('查看详情', null) +
      '<div class="mini-surface mini-modal"><div class="mini-head"><b>详细信息</b>' +
      icon('close') +
      '</div><div class="mini-placeholder"></div></div></div>',
    'wide-table': () =>
      '<div class="mini-surface mini-grid-table">' +
      '<span>片名</span><span>时间</span><span>场地</span>' +
      '<span>海鸥的来信</span><span>19:30</span><span>露台</span>' +
      '<span>长夜电台</span><span>21:00</span><span>东堂</span></div>',
    'field-group': () =>
      '<div class="mini-surface mini-group-card"><div class="mini-head"><b>启用环境声</b>' +
      '<i class="mini-check">' +
      icon('check') +
      '</i></div>' +
      '<div class="mini-group"><span class="mini-muted">轨道名称</span><div class="mini-input">树冠风声</div></div></div>',
    'input-visibility': () =>
      '<div class="mini-surface mini-input-card"><b>访客短码</b>' +
      '<div class="mini-input"><span class="mini-secret">••••••</span>' +
      '<span class="mini-reveal-code">628 417</span><span class="mini-end">' +
      icon('eye') +
      '</span></div></div>',
    'progress-disclosure': () =>
      '<div class="mini-surface mini-progress"><div class="mini-head"><b>整理进度</b><span>2 / 3</span></div>' +
      '<div class="mini-step">' +
      icon('check') +
      '<span>已完成收集</span></div>' +
      '<div class="mini-step"><i></i><span>正在整理</span><span class="mini-end">' +
      icon('down') +
      '</span></div></div>',
  }

  window.miniPreview = (slug) =>
    Object.hasOwn(previews, slug)
      ? '<div class="mini-scene" aria-hidden="true">' +
        previews[slug]() +
        '</div>'
      : '<span class="mini-action">查看演示 →</span>'
})()
