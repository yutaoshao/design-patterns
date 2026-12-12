;(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)]
  const list = window.atlasItems
  // Only insert catalogue labels as text, even when a title contains markup.
  function label(text) {
    const span = document.createElement('span')
    span.textContent = text
    return span.innerHTML
  }
  const root = new URL('../', document.currentScript.src)
  const id =
    document.body.dataset.page === 'pattern'
      ? location.pathname
          .split('/patterns/')
          .pop()
          .replace(/\/(index\.html)?$/, '')
      : document.body.dataset.page
  const current = list.find((i) => i.path === id),
    base = current ? '../../../' : '',
    web = 'https://yutaoshao.github.io/design-patterns/',
    git = 'https://github.com/yutaoshao/design-patterns'
  const groups = [...new Set(list.map((i) => i.category))]
  const get = (k, def = '') => {
    try {
      return sessionStorage.getItem('atlas.' + k) ?? def
    } catch {
      return def
    }
  }
  const put = (k, v) => {
    try {
      sessionStorage.setItem('atlas.' + k, v)
    } catch {}
  }
  const path = (i) => base + 'patterns/' + i.path + '/index.html'
  const shapes = {
    pane: 'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M9 3v18',
    glass: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
    home: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    book: 'M3 5q4-2 9 0 5-2 9 0v15q-4-2-9 0-5-2-9 0zM12 5v15',
    ai: 'M12 3Q13 11 21 12Q13 13 12 21Q11 13 3 12Q11 11 12 3ZM19 2v5M16.5 4.5h5',
    next: 'M9 5l7 7-7 7',
    moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    out: 'M6 18 18 6M7 6h11v11',
    copy: 'M8 8h12v13H8zM4 16V3h12',
  }
  const icon = (k) =>
    '<svg class="atlasicon" aria-hidden="true" viewBox="0 0 24 24"><path d="' +
    shapes[k] +
    '"/></svg>'
  const url = (i) => web + 'patterns/' + i.path + '/README.md'
  const basics = [
    '颜色与主题',
    '字体与排版',
    '间距、圆角与阴影',
    '动效与反馈',
    '光标与按钮',
  ]
  const anchors = ['colors', 'type', 'space', 'motion', 'controls']
  const home = base + 'index.html'
  const categoryLinks = groups
    .map((g, n) => {
      const open =
        current?.category === g || get('group' + g, n < 2 ? '1' : '0') === '1'
      return (
        '<button class="group" aria-controls="grp' +
        n +
        '" aria-expanded="' +
        open +
        '">' +
        label(g) +
        icon('next') +
        '</button><div id="grp' +
        n +
        '" class="kids" ' +
        (open ? '' : 'hidden') +
        '>' +
        list
          .filter((i) => i.category === g)
          .map(
            (i) =>
              '<a href="' +
              path(i) +
              '" ' +
              (current === i ? 'aria-current="page"' : '') +
              '>' +
              label(i.title) +
              '</a>',
          )
          .join('') +
        '</div>'
      )
    })
    .join('')
  const badge = current
    ? current.title
    : id === 'home'
      ? '全部模式'
      : id === 'ai'
        ? 'AI 接入'
        : '设计基础'
  document.body.insertAdjacentHTML(
    'afterbegin',
    '<div id="rail" role="navigation" aria-label="图鉴导航"><a class="wordmark" href="' +
      home +
      '"><img src="' +
      base +
      'assets/mark.svg" width="27" alt="">交互图鉴</a><div class="railscroll"><button id="lookup">' +
      icon('glass') +
      '搜索模式<kbd>⌘ K</kbd></button><a href="' +
      home +
      '" ' +
      (id === 'home' ? 'aria-current="page"' : '') +
      '>' +
      icon('home') +
      '全部模式<span class="total">' +
      list.length +
      '</span></a><a class="basepage" href="' +
      base +
      'foundations.html" ' +
      (id === 'foundations' ? 'aria-current="page"' : '') +
      '>' +
      icon('book') +
      '设计基础</a>' +
      (id === 'foundations'
        ? '<div class="kids">' +
          basics
            .map((b, i) => '<a href="#' + anchors[i] + '">' + b + '</a>')
            .join('') +
          '</div>'
        : '') +
      '<div class="labelnav">交互模式</div>' +
      categoryLinks +
      '</div><div class="railbottom"><a href="' +
      base +
      'ai.html" ' +
      (id === 'ai' ? 'aria-current="page"' : '') +
      '>' +
      icon('ai') +
      'AI 接入指南</a></div></div><div id="bar"><button id="fold" aria-controls="rail">' +
      icon('pane') +
      '</button><div class="crumb">' +
      (current
        ? '<a href="' +
          home +
          '?group=' +
          encodeURIComponent(current.category) +
          '">' +
          label(current.category) +
          '</a><span>/</span>'
        : '') +
      label(badge) +
      '</div><a href="' +
      git +
      '" target="_blank" rel="noopener">GitHub ' +
      icon('out') +
      '</a><button id="night"></button></div><div id="message" role="status" hidden></div>',
  )
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
    $$('#lookup kbd,.omni kbd').forEach((el) => (el.textContent = 'Ctrl K'))
  }
  const rail = $('.railscroll')
  rail.scrollTop = Number(get('rail'))
  rail.onscroll = () => put('rail', rail.scrollTop)
  const active = rail.querySelector('[aria-current]')
  if (active) active.scrollIntoView({ block: 'nearest' })
  $$('.group').forEach(
    (g, n) =>
      (g.onclick = () => {
        const box = g.nextElementSibling
        box.hidden = !box.hidden
        g.setAttribute('aria-expanded', !box.hidden)
        put('group' + groups[n], box.hidden ? '0' : '1')
      }),
  )
  function fold(flag) {
    document.body.classList.toggle('folded', flag)
    $('#fold').setAttribute('aria-expanded', !flag)
    $('#fold').title = flag ? '展开侧栏' : '收起侧栏'
    $('#fold').setAttribute('aria-label', $('#fold').title)
    put('fold', +flag)
  }
  fold(get('fold') === '1')
  $('#fold').onclick = () => fold(!document.body.classList.contains('folded'))
  function night(dark) {
    document.documentElement.classList.toggle('dark', dark)
    $('#night').innerHTML = icon(dark ? 'sun' : 'moon')
    $('#night').title = dark ? '切换到浅色模式' : '切换到深色模式'
    $('#night').setAttribute('aria-label', $('#night').title)
    put('dark', +dark)
  }
  night(get('dark') === '1')
  $('#night').onclick = () =>
    night(!document.documentElement.classList.contains('dark'))
  function searchNow() {
    if (id === 'home') {
      $('.omni input').focus()
      window.scrollTo(0, 0)
    } else location.href = home + '?search=1'
  }
  $('#lookup').onclick = searchNow
  document.addEventListener('keydown', (e) => {
    if (
      (e.metaKey || e.ctrlKey) &&
      e.key.toLowerCase() === 'k' &&
      !$('dialog[open]')
    ) {
      e.preventDefault()
      searchNow()
    }
  })
  let timer
  async function clip(el, text = el.textContent) {
    const msg = $('#message')
    try {
      await navigator.clipboard.writeText(text)
      msg.textContent = '已复制到剪贴板'
    } catch {
      if (el.tagName === 'A') {
        window.prompt('复制地址', text)
        return
      }
      getSelection().selectAllChildren(el)
      msg.textContent = '已选中内容，请手动复制'
    }
    msg.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => (msg.hidden = true), 2000)
  }
  function prompt(i, style = true, wish = '') {
    return [
      '请读取 ' + web + 'llms.txt',
      i
        ? '参考「' + i.title + '」实现交互。\n' + url(i)
        : '按我的需求检索合适的交互模式，读取对应规范。',
      style
        ? '采用极简中性基础设计规范。\n' + web + 'docs/DESIGN.md'
        : '沿用当前项目的视觉风格。',
      wish ? '我的需求是' + wish : '',
      '复用项目现有组件，按适用场景和验收清单实现并验证，说明实际结果。',
    ]
      .filter(Boolean)
      .join('\n\n')
  }
  function promptBox(target, i) {
    target.innerHTML =
      '<div class="prompthead"><strong>提示词</strong><button class="black">' +
      icon('copy') +
      '复制给 AI</button></div><pre></pre>'
    const code = target.querySelector('pre')
    code.textContent = prompt(i)
    target.querySelector('button').onclick = () => clip(code)
    return code
  }
  if (id === 'home') {
    const params = new URLSearchParams(location.search)
    let chosen = groups.includes(params.get('group'))
      ? params.get('group')
      : '全部'
    const input = $('.omni input')
    input.value = params.get('q') || ''
    if (params.has('search')) input.focus()
    $('.filters').innerHTML = ['全部', ...groups]
      .map((c) => '<button>' + label(c) + '</button>')
      .join('')
    function draw() {
      const q = input.value.toLowerCase().trim().split(/\s+/)
      const matched = list.filter(
        (i) =>
          (chosen === '全部' || i.category === chosen) &&
          q.every((s) =>
            (i.keywords + i.title + i.category + i.en)
              .toLowerCase()
              .includes(s),
          ),
      )
      $$('.filters button').forEach((b) =>
        b.setAttribute('aria-pressed', b.textContent === chosen),
      )
      $('#tiles').innerHTML = matched
        .map(
          (i) =>
            '<a class="tile" href="' +
            path(i) +
            '"><div class="mini" aria-hidden="true">' +
            window.miniPreview(i.path.split('/')[1]) +
            '</div><div class="caption"><div><strong>' +
            label(i.title) +
            '</strong><span>' +
            label(i.en) +
            '</span></div>' +
            icon('out') +
            '</div></a>',
        )
        .join('')
      $('#nothing').hidden = !!matched.length
    }
    $$('.filters button').forEach(
      (b) =>
        (b.onclick = () => {
          chosen = b.textContent
          filter()
        }),
    )
    $('#nothing button').onclick = () => {
      input.value = ''
      chosen = '全部'
      filter()
      input.focus()
    }
    function filter() {
      const filters = new URLSearchParams()
      if (chosen !== '全部') filters.set('group', chosen)
      if (input.value) filters.set('q', input.value)
      if (location.protocol !== 'file:')
        history.replaceState(
          null,
          '',
          location.pathname + (filters.size ? '?' + filters : ''),
        )
      draw()
    }
    input.oninput = filter
    input.onkeydown = (e) => {
      if (e.key === 'Enter' && !e.isComposing) $('#tiles a')?.click()
    }
    draw()
  }
  if (current) {
    const ai = $('#agent-help')
    promptBox(ai, current)
    const rel = list.filter(
      (i) => i.category === current.category && i !== current,
    )
    ai.insertAdjacentHTML(
      'beforeend',
      '<div class="links"><a href="' +
        url(current) +
        '" target="_blank">在线 Markdown 规范 ↗</a><a href="' +
        base +
        'ai.html?mode=' +
        id +
        '">自定义提示词 →</a></div>' +
        (rel.length
          ? '<div class="links">同类模式 ' +
            rel
              .map(
                (i) => '<a href="' + path(i) + '">' + label(i.title) + '</a>',
              )
              .join('') +
            '</div>'
          : ''),
    )
    const n = list.indexOf(current)
    $('#neighbors').innerHTML =
      (n
        ? '<a href="' +
          path(list[n - 1]) +
          '">← ' +
          label(list[n - 1].title) +
          '</a>'
        : '<a href="' + home + '">← 全部模式</a>') +
      (n < list.length - 1
        ? '<a href="' +
          path(list[n + 1]) +
          '">' +
          label(list[n + 1].title) +
          ' →</a>'
        : '<a href="' + home + '">全部模式 →</a>')
    $('#repo-link').href = git + '/tree/main/patterns/' + current.path
    const css = [...document.querySelectorAll('link[rel="stylesheet"],style')]
      .map((el) =>
        el.href
          ? window.atlasStyles[
              new URL(el.href).pathname.slice(root.pathname.length)
            ]
          : el.textContent,
      )
      .filter(Boolean)
      .join('\n')
    const examples = [
      $('#demo').outerHTML,
      css.trim(),
      $('#source code').textContent,
    ]
    const code = $('#source code')
    $$('.lang button').forEach(
      (b, n) =>
        (b.onclick = () => {
          $$('.lang button').forEach((x) =>
            x.setAttribute('aria-pressed', x === b),
          )
          code.textContent = examples[n]
        }),
    )
    $('.lang button').click()
    $('#copy-code').onclick = () => clip(code)
    $('#copy-spec').onclick = () => {
      $('[aria-controls=spec]').click()
      clip($('#spec'), $('#spec').innerText)
    }
  }
  if (id === 'ai') {
    const choice = $('#choice'),
      wish = $('#wish'),
      style = $('#styleOpt')
    const example = wish.value
    list.forEach((i) => choice.add(new Option(i.title, i.path)))
    const preset = new URLSearchParams(location.search).get('mode')
    if (list.some((i) => i.path === preset)) {
      choice.value = preset
      wish.value = ''
    }
    const code = promptBox($('#airesult'))
    function update() {
      code.textContent = prompt(
        list.find((i) => i.path === choice.value),
        style.checked,
        wish.value.trim(),
      )
    }
    choice.onchange = () => {
      if (wish.value === example) wish.value = ''
      update()
    }
    wish.oninput = style.onchange = update
    update()
    $('#resources').innerHTML = [
      ['llms.txt', '按需求查找模式'],
      ['llms-full.txt', '离线读取完整规范'],
      ['docs/DESIGN.md', '极简中性基础规范'],
      ['docs/integration.md', 'Agent 接入指南'],
    ]
      .map(
        ([file, label]) =>
          '<div><a target="_blank" href="' +
          web +
          file +
          '">' +
          file +
          ' ↗</a><span>' +
          label +
          '</span><button>复制地址</button></div>',
      )
      .join('')
    $$('#resources button').forEach(
      (b) =>
        (b.onclick = () =>
          clip(
            b.parentElement.querySelector('a'),
            b.parentElement.querySelector('a').href,
          )),
    )
  }
})()
