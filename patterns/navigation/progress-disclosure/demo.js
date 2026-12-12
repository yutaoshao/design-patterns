source.textContent = bindProgressDisclosure.toString()
const scene = document.querySelector('.pattern-board')
const next = scene.querySelector('#next')
const mode = scene.querySelector('#mode')
const progress = bindProgressDisclosure({
  summary: scene.querySelector('#current'),
  button: scene.querySelector('#toggle'),
  list: scene.querySelector('#steps'),
  live: scene.querySelector('#count'),
})

function resetProgress() {
  progress.reset(mode.value === 'one' ? ['校准反射镜'] : ['校准反射镜', '拍摄曝光', '合成星轨'])
  next.textContent = '完成当前步骤'
  next.removeAttribute('aria-disabled')
}

next.addEventListener('click', () => {
  if (next.getAttribute('aria-disabled') === 'true') return
  if (progress.advance()) {
    next.setAttribute('aria-disabled', 'true')
    next.textContent = '观测结束'
  }
})
scene.querySelector('#reset').addEventListener('click', () => { mode.value = 'many'; resetProgress() })
mode.addEventListener('change', resetProgress)
resetProgress()
