document.querySelector('#demo').insertAdjacentHTML(
  'afterbegin',
  `<section class="stage">
<svg class="scene" viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#a6e0d3"/><stop offset=".8" stop-color="#fff0c5"/></linearGradient></defs>
<rect width="1200" height="480" fill="url(#sky)"/><circle cx="110" cy="130" r="59" fill="#ff875b"/>
<path fill="#83cbba" d="M0 278Q200 130 570 272T1200 160V480H0"/>
<path fill="#268f8d" d="M0 210Q240 410 600 314T1200 260V480H0"/>
<path fill="#206776" d="M0 365Q270 250 570 376T1200 290V480H0"/>
<path fill="#173e56" d="M0 344Q290 508 600 410T1200 418V480H0"/>
</svg>
<div class="card">
<div class="row"><div><h2>海岛漫游</h2><small>沿海线与山林线 · 8 个站点</small></div>
<button id="open" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><path d="M9 4 3 7v14l6-3 6 3 6-3V4l-6 3-6-3Zm0 0v14m6-11v14"/></svg>查看路线图</button></div>
<div id="mini"></div></div>
<button id="expand-demo" title="展开演示" aria-label="展开演示"><svg aria-hidden="true"><use href="#expand"/></svg></button></section>
<div class="settings"><strong>演示设置</strong><small>点遮罩、右上角关闭按钮或按 Esc，弹窗会收回原处。</small><button id="slow" aria-pressed="false">慢放动效</button></div>
<dialog id="route" aria-labelledby="title">
<div class="row"><h2 id="title">海岛漫游 · 路线图</h2>
<div class="tools"><button id="minus" aria-label="缩小"><svg viewBox="0 0 24 24"><path d="M4 12h16"/></svg></button><output id="percent">100%</output><button id="plus" aria-label="放大"><svg viewBox="0 0 24 24"><path d="M4 12h16M12 4v16"/></svg></button><button id="fit">适应窗口</button><button id="exit-route" aria-label="关闭" autofocus><svg viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5"/></svg></button></div></div>
<div id="view" tabindex="0" aria-label="路线图，可用方向键平移，加减键缩放"><svg id="map" width="1120" height="340" viewBox="0 0 1120 340" role="img" aria-label="从渡口出发，经两条路线汇合到灯塔">
<g stroke-width="5" fill="none"><path stroke="#168b89" d="M100 170H190Q216 170 216 144V96Q216 70 242 70H878Q904 70 904 96V144Q904 170 930 170H1020"/><path stroke="#e28149" d="M100 170H190Q216 170 216 196V244Q216 270 242 270H878Q904 270 904 244V196Q904 170 930 170H1020"/></g>
</svg></div>
<small>滚轮围绕光标缩放 · 按住拖动或用方向键平移 · 双击画布恢复全图</small>
</dialog>
`,
)
const $ = (id) => document.getElementById(id)
const modal = $('route'),
  view = $('view'),
  map = $('map'),
  trigger = $('open')
const points = [
  [100, 170, '渡口', 'M2 14h20l-4 6H6zM7 14V8h10v6M12 8V3'],
  [330, 70, '白沙湾', 'M2 10q5-10 10 0t10 0M2 17q5-10 10 0t10 0'],
  [
    560,
    70,
    '珊瑚礁',
    'M12 22V3M12 14Q4 14 4 7M12 18Q20 18 20 10M8 12V5M16 17V8',
  ],
  [790, 70, '听潮屋', 'M2 12 12 3l10 9M5 10v11h14V10M10 21v-7h4v7'],
  [330, 270, '松林坡', 'M12 2 5 12h3l-5 6h18l-5-6h3zM12 18v4'],
  [560, 270, '云雾谷', 'M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8Z'],
  [790, 270, '望海峰', 'M1 20 9 5l5 8 3-5 6 12zM6 11h6'],
  [
    1020,
    170,
    '灯塔',
    'M7 21 9 9h6l2 12zM8 9V5l4-3 4 3v4zM2 6h3m14 0h3M5 21h14',
  ],
]
for (const [x, y, name, d] of points) {
  const c = y === 70 ? '#087770' : y === 270 ? '#ae511f' : '#354871'
  map.insertAdjacentHTML(
    'beforeend',
    `<g transform="translate(${x} ${y})"><rect x="-87" y="-39" width="174" height="78" rx="16" fill="white" stroke="${c}" stroke-width="2"/><circle cx="-50" r="22" fill="${c}" fill-opacity=".11"/><path transform="translate(-62 -12)" d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="-14" y="8" font-size="23" font-weight="600" fill="#233546">${name}</text></g>`,
  )
}
const mini = map.cloneNode(true)
for (const attr of ['id', 'width', 'height']) mini.removeAttribute(attr)
$('mini').append(mini)
const slow = $('slow')
slow.onclick = () => {
  const active = slow.getAttribute('aria-pressed') !== 'true'
  slow.setAttribute('aria-pressed', active)
  slow.textContent = active ? '慢放中 · 恢复正常' : '慢放动效'
}

const fit = bindPanZoom({
  panel: modal,
  view,
  map,
  plus: $('plus'),
  minus: $('minus'),
  reset: $('fit'),
  percent: $('percent'),
})
const dismiss = bindZoomDialog(
  modal,
  trigger,
  $('exit-route'),
  () => slow.getAttribute('aria-pressed') === 'true',
  fit,
)
bindBackdrop(modal, dismiss)
