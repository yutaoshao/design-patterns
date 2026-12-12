function bindInputActions({ input, visibility, clear, status }) {
  function refresh() {
    visibility.textContent = input.type === 'password' ? '显示' : '隐藏'
    clear.setAttribute('aria-disabled', String(input.value.length === 0))
  }

  visibility.addEventListener('click', () => {
    input.type = input.type === 'password' ? 'text' : 'password'
    refresh()
  })

  clear.addEventListener('click', () => {
    if (!input.value) return
    input.value = ''
    input.type = 'password'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    status.textContent = '短码已清空'
    input.focus()
  })

  input.addEventListener('input', () => {
    status.textContent = ''
    refresh()
  })
  refresh()
  return refresh
}
