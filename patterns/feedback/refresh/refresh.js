function bindRefresh(button, load, render, notify) {
  button.addEventListener('click', async () => {
    if (button.getAttribute('aria-busy') === 'true') return
    button.setAttribute('aria-busy', 'true')
    button.setAttribute('aria-disabled', 'true')
    try {
      notify('busy', '刷新中')
      render(await load())
    } catch (error) {
      notify('error', '刷新失败，请稍后重试', error)
      return
    } finally {
      button.removeAttribute('aria-busy')
      button.removeAttribute('aria-disabled')
    }
    notify('success', '已刷新')
  })
}
