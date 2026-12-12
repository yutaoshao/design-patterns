source.textContent = bindInputActions.toString()
const scene = document.querySelector('.pattern-board')
const code = scene.querySelector('#short-code')
const status = scene.querySelector('#code-status')
const refresh = bindInputActions({
  input: code, visibility: scene.querySelector('#visibility'),
  clear: scene.querySelector('#clear'), status,
})
scene.querySelector('#reset').addEventListener('click', () => {
  code.value = code.defaultValue
  code.type = 'password'
  status.textContent = ''
  refresh()
})
