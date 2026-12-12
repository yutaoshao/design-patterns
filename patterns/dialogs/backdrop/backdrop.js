function bindBackdrop(modal, dismiss) {
  function outside(event) {
    const box = modal.getBoundingClientRect()
    return (
      event.target === modal &&
      (event.clientX < box.left ||
        event.clientX >= box.right ||
        event.clientY < box.top ||
        event.clientY >= box.bottom)
    )
  }
  let pointer = null
  modal.addEventListener('pointerdown', (event) => {
    pointer =
      event.isPrimary && event.button === 0 && outside(event)
        ? event.pointerId
        : null
  })
  modal.addEventListener('pointercancel', () => {
    pointer = null
  })
  modal.addEventListener('pointerup', (event) => {
    const shouldClose = pointer === event.pointerId && outside(event)
    pointer = null
    if (shouldClose) dismiss()
  })
}
