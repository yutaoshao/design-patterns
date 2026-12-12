source.textContent = bindSubmit.toString()
const scene = document.querySelector('.pattern-board')
const form = scene.querySelector('form')
const button = scene.querySelector('#submit')
const reset = scene.querySelector('#reset')
const failure = scene.querySelector('#failure')
const status = scene.querySelector('#submit-status')
const hint = scene.querySelector('#submit-hint')
const serial = scene.querySelector('#ticket-state')

function sendPostcard() {
  const rejectDelivery = failure.checked
  return new Promise((resolve, reject) => {
    setTimeout(() => rejectDelivery ? reject(new Error('暂时无法投递')) : resolve(), 1200)
  })
}

function showSubmit(state) {
  const pending = state === 'pending'
  const complete = state === 'success'
  form.elements.message.readOnly = pending || complete
  reset.disabled = pending
  failure.disabled = pending
  const labels = {
    idle: ['寄出明信片', '', '等待寄出'],
    pending: ['正在寄出…', '正在处理，请稍候。', '投递中'],
    success: ['已寄出', '明信片已送入投递队列。', '投递成功'],
    error: ['重新寄出', '暂时无法投递。取消「模拟失败」后重试。', '等待重试'],
  }
  button.textContent = labels[state][0]
  status.textContent = labels[state][1]
  hint.dataset.state = state
  serial.textContent = labels[state][2]
}

const resetSubmit = bindSubmit(form, button, sendPostcard, showSubmit)
reset.addEventListener('click', () => {
  form.reset()
  failure.checked = false
  resetSubmit()
})
