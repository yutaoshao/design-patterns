function bindSubmenu(parent, child, place, hideTip) {
  let timer
  function hide() {
    clearTimeout(timer)
    child.hidden = true
    parent.setAttribute('aria-expanded', 'false')
  }
  function show(keyboard) {
    clearTimeout(timer)
    hideTip()
    child.hidden = false
    parent.setAttribute('aria-expanded', 'true')
    place(child, parent, true)
    if (keyboard) child.querySelector('button').focus()
  }
  function leave() {
    clearTimeout(timer)
    timer = setTimeout(() => {
      if (!child.contains(document.activeElement)) hide()
    }, 300)
  }
  parent.onpointerenter = () => {
    clearTimeout(timer)
    hideTip()
    timer = setTimeout(() => show(false), 150)
  }
  parent.onpointerleave = child.onpointerleave = leave
  child.onpointerenter = () => {
    clearTimeout(timer)
    hideTip()
  }
  parent.onclick = () => show(true)
  parent.onkeydown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      show(true)
    }
  }
  parent.parentElement.addEventListener('keydown', (e) => {
    if (!child.hidden && ['ArrowLeft', 'Escape'].includes(e.key)) {
      e.preventDefault()
      hide()
      parent.focus()
    }
  })
  return hide
}
