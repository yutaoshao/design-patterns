function bindMenu(menu, beforeMove) {
  const rows = [...menu.querySelectorAll(':scope > button')]
  menu.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || !rows.includes(event.target)) return
    const current = rows.indexOf(event.target)
    const next = {
      ArrowDown: (current + 1) % rows.length,
      ArrowUp: (current + rows.length - 1) % rows.length,
      Home: 0,
      End: rows.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    beforeMove()
    rows[next].focus()
  })
}
