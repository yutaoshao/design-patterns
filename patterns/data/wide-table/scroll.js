function bindWideTable({ region, left, right }) {
  function sync() {
    const max = region.scrollWidth - region.clientWidth
    left.setAttribute('aria-disabled', String(region.scrollLeft <= 1))
    right.setAttribute('aria-disabled', String(region.scrollLeft >= max - 1))
  }

  function move(direction) {
    region.scrollLeft += direction * Math.max(120, Math.floor(region.clientWidth / 2))
  }

  region.addEventListener('scroll', sync)
  region.addEventListener('keydown', event => {
    if (event.target !== region || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    if (event.key === 'Home') region.scrollLeft = 0
    else if (event.key === 'End') region.scrollLeft = region.scrollWidth - region.clientWidth
    else move(event.key === 'ArrowLeft' ? -1 : 1)
  })
  left.addEventListener('click', () => move(-1))
  right.addEventListener('click', () => move(1))
  new ResizeObserver(sync).observe(region)
  sync()
}
