(() => {
  const page = document.querySelector('.foundations')
  const root = document.documentElement
  const colors = page.querySelectorAll('.color-swatch')
  const colorResult = document.getElementById('color-result')

  function updateSwatches() {
    const theme = getComputedStyle(root)
    for (const swatch of colors) {
      const value = theme.getPropertyValue(swatch.dataset.token).trim()
      const label = swatch.querySelector('.swatch-label span').textContent
      swatch.querySelector('code').textContent = value
      swatch.setAttribute('aria-label', '复制' + label + '色值 ' + value)
    }
    colorResult.textContent = ''
  }

  updateSwatches()
  new MutationObserver(updateSwatches).observe(root, {
    attributes: true,
    attributeFilter: ['class', 'data-theme'],
  })

  for (const swatch of colors) {
    swatch.addEventListener('click', async () => {
      const label = swatch.querySelector('.swatch-label span').textContent
      const code = swatch.querySelector('code')
      const value = code.textContent
      try {
        await navigator.clipboard.writeText(value)
        colorResult.textContent = '已复制' + label + ' ' + value
      } catch {
        window.getSelection()?.selectAllChildren(code)
        colorResult.textContent = '色值已选中，可手动复制'
      }
    })
  }

  const spacing = document.getElementById('spacing-choices')
  const sample = document.getElementById('spacing-example')
  for (const choice of spacing.querySelectorAll('button')) {
    choice.addEventListener('click', () => {
      spacing.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false')
      choice.setAttribute('aria-pressed', 'true')
      sample.style.setProperty('--sample-gap', choice.dataset.gap + 'px')
    })
  }

  const play = document.getElementById('motion-play')
  const reduced = document.getElementById('motion-reduced')
  const motionResult = document.getElementById('motion-result')
  const systemMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const motionSurfaces = page.querySelectorAll('.motion-surface')
  play.addEventListener('click', () => {
    for (const surface of motionSurfaces) {
      for (const animation of surface.getAnimations()) animation.cancel()
    }

    if (reduced.checked || systemMotion.matches) {
      motionResult.textContent = '已直接显示最终状态'
      return
    }

    for (const surface of motionSurfaces) {
      surface.animate(
        [
          { opacity: 0, transform: 'translateY(7px) scale(.96)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        { duration: Number(surface.dataset.ms), easing: 'ease-out' },
      )
    }
    motionResult.textContent = '已播放 120、180 和 300 毫秒的过渡'
  })

  const save = document.getElementById('sample-save')
  const reset = document.getElementById('sample-reset')
  const buttonResult = document.getElementById('button-result')
  let timer

  save.addEventListener('click', () => {
    if (save.getAttribute('aria-busy') === 'true') return
    save.setAttribute('aria-busy', 'true')
    save.textContent = '保存中…'
    buttonResult.textContent = '正在保存示例'
    timer = setTimeout(() => {
      save.removeAttribute('aria-busy')
      save.textContent = '保存'
      buttonResult.textContent = '已保存示例'
    }, 700)
  })

  reset.addEventListener('click', () => {
    clearTimeout(timer)
    save.removeAttribute('aria-busy')
    save.textContent = '保存'
    buttonResult.textContent = '已重置示例'
  })
})()
