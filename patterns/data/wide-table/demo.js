source.textContent = bindWideTable.toString()
const scene = document.querySelector('.pattern-board')
const region = scene.querySelector('#movie-times')
const width = scene.querySelector('#window-width')
bindWideTable({ region, left: scene.querySelector('#back'), right: scene.querySelector('#forward') })

function updateWidth() {
  scene.querySelector('.movie-card').classList.toggle('movie-card-narrow', width.value === 'narrow')
}
width.addEventListener('change', updateWidth)
scene.querySelector('#reset').addEventListener('click', () => {
  width.value = 'normal'
  updateWidth()
  region.scrollLeft = 0
})
