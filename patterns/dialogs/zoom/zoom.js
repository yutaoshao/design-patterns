function bindZoomDialog(modal, trigger, closeButton, isSlow, afterOpen) {
  let closing = false
  let anim
  trigger.onclick = (e) => {
    const b = trigger.getBoundingClientRect()
    modal.showModal()
    afterOpen()
    const r = modal.getBoundingClientRect()
    modal.style.transformOrigin =
      (e.detail ? e.clientX : b.left + b.width / 2) -
      r.left +
      'px ' +
      ((e.detail ? e.clientY : b.top + b.height / 2) - r.top) +
      'px'
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : isSlow()
        ? 1050
        : 300
    modal.style.setProperty('--fade', duration * 0.72 + 'ms')
    modal.classList.add('visible')
    anim = modal.animate(
      [
        { transform: 'scale(.08)', opacity: 0 },
        { transform: 'scale(1)', opacity: 1 },
      ],
      { duration, easing: 'cubic-bezier(.17,.84,.26,1)', fill: 'both' },
    )
  }
  async function dismiss() {
    if (closing || !modal.open) return
    closing = true
    modal.classList.remove('visible')
    if (anim.effect.getTiming().duration > 0) {
      anim.playbackRate = -1.3
      anim.play()
      await anim.finished
    }
    modal.close()
    anim.cancel()
    closing = false
    trigger.focus({ preventScroll: true })
  }
  closeButton.onclick = dismiss
  modal.oncancel = (e) => {
    e.preventDefault()
    dismiss()
  }
  return dismiss
}
