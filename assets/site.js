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
