function bindFieldGroup(toggle, group, requiredField) {
  function sync() {
    const enabled = toggle.checked
    const focusIsInside = group.contains(document.activeElement)
    group.disabled = !enabled
    requiredField.required = enabled
    if (!enabled && focusIsInside) toggle.focus()
  }

  toggle.addEventListener('change', sync)
  sync()
  return sync
}
