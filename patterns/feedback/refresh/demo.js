source.textContent = bindRefresh.toString()
const controls = demo.querySelector('form')
const palettes = [
  ['海风来信', '#153F56', '#168B89', '#9BDECA', '#FFF1C9', '#FF8157'],
  ['暮色漫游', '#29265B', '#7162C5', '#C1B5F5', '#FFD8C5', '#FF725E'],
  ['山间茶室', '#163E35', '#51805E', '#BBD693', '#FFF4CF', '#F3AC42'],
  ['晴空航线', '#12366D', '#2877CA', '#88CEFA', '#FFF2DA', '#FFC340'],
  ['桃子汽水', '#68234F', '#CE5172', '#FFA499', '#FFEAC5', '#FF623C'],
]
let current = 0

function showPalette(index) {
  const [name, ...colors] = palettes[index]
  const swatches = colors.map((hex, i) => {
    const item = document.createElement('li')
    item.textContent = hex
    item.style.setProperty('--color', hex)
    demo.style.setProperty('--c' + (i + 1), hex)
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
