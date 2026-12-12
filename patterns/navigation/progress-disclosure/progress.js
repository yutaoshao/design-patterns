function bindProgressDisclosure({ summary, button, list, live }) {
  let steps = []
  let active = 0
  let expanded = false

  function render() {
    const complete = active === steps.length
    summary.textContent = complete ? '全部步骤已完成' : steps[active]
    live.textContent = complete ? '全部步骤已完成' : '第 ' + (active + 1) + ' 步，共 ' + steps.length + ' 步'
    button.hidden = steps.length < 2
    button.textContent = expanded ? '收起步骤' : '展开步骤'
    button.setAttribute('aria-expanded', String(expanded))
    list.hidden = !expanded
    list.replaceChildren(...steps.map((title, index) => {
      const row = document.createElement('li')
      if (index === active) row.setAttribute('aria-current', 'step')
      const state = document.createElement('span')
      state.textContent = index < active ? '已完成' : index === active ? '进行中' : '待开始'
      row.append(title, state)
      return row
    }))
  }

  button.addEventListener('click', () => {
    expanded = !expanded
    render()
  })

  return {
    reset(titles) {
      steps = [...titles]
      active = 0
      expanded = false
      render()
    },
    advance() {
      if (active < steps.length) active++
      render()
      return active === steps.length
    },
  }
}
