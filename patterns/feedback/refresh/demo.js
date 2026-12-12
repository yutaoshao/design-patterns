source.textContent = bindRefresh.toString()
const controls = demo.querySelector('form')
const palettes = [
  ['墨与纸', '#191919', '#505050', '#969696', '#D6D6D6', '#F5F5F5'],
  ['薄雾', '#35404A', '#707B84', '#9EA6AC', '#C8CED2', '#EAEDEF'],
  ['陶土', '#422F28', '#775F52', '#B39B89', '#D7C8B9', '#F4EFE8'],
  ['松林', '#223630', '#486158', '#82988C', '#B8C6BE', '#EBF0ED'],
  ['暮色', '#302E36', '#5B5965', '#928F9E', '#CDCBD4', '#F0EFF4'],
]
let current = 0

function showPalette(index) {
  const [name, ...colors] = palettes[index]
  const swatches = colors.map((hex) => {
    const item = document.createElement('li')
    item.textContent = hex
    item.style.setProperty('--color', hex)
    return item
  })
  document.querySelector('#palette-name').textContent = name
  document.querySelector('#swatches').replaceChildren(...swatches)
  current = index
}

function nextPalette() {
  const { delay, failure } = controls.elements
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (failure.checked) reject(new Error('模拟失败'))
      else resolve((current + 1) % palettes.length)
    }, Number(delay.value))
  })
}

function reportRefresh(state, message, error) {
  for (const control of controls.elements) control.disabled = state === 'busy'
  if (error && error.message !== '模拟失败') console.error(error)
  if (error?.message === '模拟失败') message = '模拟刷新失败，关闭「模拟失败」后重试'
  if (state === 'success') message = '配色已刷新'
  toast(state, message)
}

bindRefresh(demo.querySelector('#refresh-button'), nextPalette, showPalette, reportRefresh)
showPalette(0)
controls.addEventListener('reset', () => {
  showPalette(0)
  toast('success', '演示已重置')
})
