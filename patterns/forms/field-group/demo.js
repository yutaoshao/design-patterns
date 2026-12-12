source.textContent = bindFieldGroup.toString()
const scene = document.querySelector('.pattern-board')
const form = scene.querySelector('form')
const sound = form.elements.sound
const title = form.elements.source
const group = form.querySelector('fieldset')
const result = scene.querySelector('[role=status]:not(.toast)')
const syncGroup = bindFieldGroup(sound, group, title)
form.addEventListener('input', () => { result.textContent = '' })
form.addEventListener('submit', event => {
  event.preventDefault()
  const enabled = new FormData(form).has('sound')
  result.textContent = enabled ? '已保存声音轨设置' : '已保存静音设置'
})
scene.querySelector('#reset').addEventListener('click', () => {
  form.reset()
  syncGroup()
  result.textContent = ''
})
