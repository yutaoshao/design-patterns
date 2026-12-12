const patterns = [
  {
    path: 'feedback/refresh',
    title: '刷新反馈',
    category: '操作反馈',
    keywords: '加载 轻提示 loading refresh toast message',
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
