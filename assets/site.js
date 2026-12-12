const demo = document.querySelector('#demo')
const notice = document.querySelector('.toast')
let hideTimer
function toast(state, message) {
  clearTimeout(hideTimer)
  notice.dataset.state = state
  notice.querySelector('use').setAttribute('href', state === 'error' ? '#close' : '#tick')
  notice.querySelector('span').textContent = message
  if (state !== 'busy') {
    hideTimer = setTimeout(() => {
      delete notice.dataset.state
      notice.querySelector('span').textContent = ''
    }, state === 'error' ? 5000 : 2500)
  }
}

function setIcon(button, label, icon) {
  button.title = label
  button.setAttribute('aria-label', label)
  button.querySelector('use').setAttribute('href', '#' + icon)
}

const theme = document.querySelector('#theme')
theme.onclick = () => {
  const dark = document.documentElement.classList.toggle('dark')
  setIcon(theme, dark ? '切换到浅色模式' : '切换到深色模式', dark ? 'sun' : 'moon')
}

const expand = document.querySelector('#expand-demo')
const viewer = document.querySelector('#viewer')
const notes = document.querySelector('.notes')
expand.onclick = () => {
  if (viewer.open) {
    viewer.close()
    return
  }
  viewer.append(demo)
  setIcon(expand, '收起演示', 'shrink')
  viewer.showModal()
  expand.focus()
}
viewer.onclose = () => {
  notes.before(demo)
  setIcon(expand, '展开演示', 'expand')
  expand.focus({ preventScroll: true })
}

for (const button of document.querySelectorAll('[data-open]')) {
  button.onclick = () => document.getElementById(button.dataset.open).showModal()
}
for (const button of document.querySelectorAll('dialog .close')) {
  button.onclick = () => button.closest('dialog').close()
}
const tabs = document.querySelectorAll('.tabs button')
for (const tab of tabs) {
  tab.onclick = () => {
    for (const item of tabs) {
      item.setAttribute('aria-pressed', String(item === tab))
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== tab
    }
  }
}

const source = document.querySelector('#source code')
async function copy(text, el, success) {
  try {
    await navigator.clipboard.writeText(text)
    toast('success', success)
  } catch {
    const selection = window.getSelection()
    selection.selectAllChildren(el)
    toast('error', '浏览器未允许复制，已选中内容，请手动复制')
  }
}
document.querySelector('#copy-code').onclick = () => copy(source.textContent, source, '已复制 JavaScript')
document.querySelector('#copy-spec').onclick = () => {
  document.querySelector('[aria-controls=spec]').click()
  const spec = document.querySelector('#spec')
  copy(spec.innerText, spec, '已复制交互规范')
}
