function bindTooltip(panel, tip, place, blocked) {
  let timer, active
  function hide() {
    clearTimeout(timer)
    active?.removeAttribute('aria-describedby')
    active = null
    tip.hidden = true
  }
  function leave() {
    clearTimeout(timer)
    timer = setTimeout(hide, 140)
  }
  tip.onpointerenter = () => clearTimeout(timer)
  tip.onpointerleave = hide
  for (const row of panel.querySelectorAll('[data-tip]')) {
    function schedule() {
      hide()
      timer = setTimeout(() => {
        if (blocked() || !row.getClientRects().length) return
        active = row
        tip.textContent = row.dataset.tip
        row.setAttribute('aria-describedby', tip.id)
        tip.hidden = false
        place(tip, row, true)
      }, 350)
    }
    row.onpointerenter = row.onfocus = schedule
    row.onpointerleave = leave
    row.onblur = hide
  }
  return hide
}
