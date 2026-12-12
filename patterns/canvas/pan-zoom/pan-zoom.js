function bindPanZoom({ panel, view, map, plus, minus, reset, percent }) {
  const { width, height } = map.viewBox.baseVal
  let z = 1,
    x = 0,
    y = 0,
    drag = null
  function draw() {
    const w = view.clientWidth,
      h = view.clientHeight,
      s = Math.min((w - 64) / width, (h - 60) / height) * z
    const clamp = (a, m) => Math.max(-m, Math.min(a, m))
    x = clamp(x, (w + width * s) / 2 - 100)
    y = clamp(y, (h + height * s) / 2 - 80)
    map.style.transform = `translate(${w / 2 + x - (width / 2) * s}px,${h / 2 + y - (height / 2) * s}px) scale(${s})`
    percent.textContent = Math.round(z * 100) + '%'
    minus.disabled = z <= 1
    plus.disabled = z >= 5
  }
  function fit() {
    x = y = 0
    z = 1
    draw()
  }
  function zoom(f, a = 0, b = 0) {
    const n = Math.min(5, Math.max(1, z * f))
    if (n === 1) return fit()
    x = a + ((x - a) * n) / z
    y = b + ((y - b) * n) / z
    z = n
    draw()
  }
  plus.onclick = () => zoom(1.25)
  minus.onclick = () => zoom(0.8)
  reset.onclick = view.ondblclick = fit
  view.onwheel = (e) => {
    e.preventDefault()
    const r = view.getBoundingClientRect()
    zoom(
      Math.exp(-Math.sign(e.deltaY) * 0.15),
      e.clientX - r.left - r.width / 2,
      e.clientY - r.top - r.height / 2,
    )
  }
  view.onpointerdown = (e) => {
    if (e.button !== 0 || drag) return
    view.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x: e.clientX - x, y: e.clientY - y }
    view.classList.add('drag')
  }
  view.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return
    x = e.clientX - drag.x
    y = e.clientY - drag.y
    draw()
  }
  view.onlostpointercapture = () => {
    drag = null
    view.classList.remove('drag')
  }
  panel.onkeydown = (e) => {
    if (e.key === '+' || e.key === '=') zoom(1.25)
    else if (e.key === '-') zoom(0.8)
    else if (e.key === 'ArrowLeft') x -= 48
    else if (e.key === 'ArrowRight') x += 48
    else if (e.key === 'ArrowDown') y += 48
    else if (e.key === 'ArrowUp') y -= 48
    else return
    e.preventDefault()
    draw()
  }

  new ResizeObserver(() => {
    if (view.clientWidth) fit()
  }).observe(view)
  return fit
}
