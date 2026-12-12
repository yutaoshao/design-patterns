function bindPopover(trigger, panel, { place, beforeOpen, onClose }) {
  function close(restore) {
    if (panel.hidden) return
    onClose()
    panel.hidden = true
    trigger.setAttribute('aria-expanded', 'false')
    if (restore) trigger.focus({ preventScroll: true })
  }
  function open(keyboard) {
    beforeOpen()
    panel.hidden = false
    trigger.setAttribute('aria-expanded', 'true')
    place(panel, trigger, false)
    if (keyboard) panel.querySelector('button,[tabindex="0"]').focus()
  }
  trigger.onclick = (event) =>
    panel.hidden ? open(!event.detail) : close(true)
  trigger.onkeydown = (event) => {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    open(true)
  }
  document.addEventListener('pointerdown', (event) => {
    if (!trigger.contains(event.target) && !panel.contains(event.target))
      close(false)
  })
  for (const type of ['resize', 'scroll'])
    window.addEventListener(type, () => close(false))
  panel.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return
    if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
    } else if (event.key === 'Tab') {
      const items = panel.querySelectorAll('button,[tabindex="0"]')
      if (
        panel.role === 'menu' ||
        event.target === (event.shiftKey ? items[0] : items[items.length - 1])
      )
        close(true)
    }
  })
  return close
}
