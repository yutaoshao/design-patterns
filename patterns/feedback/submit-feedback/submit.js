function bindSubmit(form, button, submit, report) {
  let busy = false
  let complete = false

  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (busy || complete) return
    busy = true
    button.setAttribute('aria-disabled', 'true')
    button.setAttribute('aria-busy', 'true')
    report('pending')
    try {
      await submit(new FormData(form))
      complete = true
      report('success')
    } catch {
      report('error')
    } finally {
      busy = false
      button.removeAttribute('aria-busy')
      if (!complete) button.removeAttribute('aria-disabled')
    }
  })

  return function reset() {
    if (busy) return
    complete = false
    button.removeAttribute('aria-disabled')
    report('idle')
  }
}
