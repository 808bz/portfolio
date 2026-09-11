export function initNav() {
  const nav = document.querySelector('.nav')
  if (!nav) return
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

export function initReveal() {
  const els = document.querySelectorAll('[data-reveal]')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  )
  els.forEach((el) => io.observe(el))
}

/* 作品卡牌：椭圆轨道动画（塔罗收藏盘）
   注意：SPA 里 innerHTML 整块替换，旧 DOM 上的 rAF 循环会随旧节点一起失效；
   每次 render 都会调用 initOrbit，新 DOM 的 update() 会立即把卡牌摆回椭圆，
   不会出现「从详情页返回后卡牌叠在中心」的问题。 */
export function initOrbit() {
  const stage = document.getElementById('work-stage')
  if (!stage) return
  const cards = Array.from(document.querySelectorAll('.work__card'))
  const total = cards.length
  if (!total) return

  const Rx = 380
  const Ry = 52
  const Rz = 220

  let currentAngle = 0
  let targetAngle = 0
  let isDragging = false
  let isHovered = false
  let activeIndex = -1
  let startX = 0
  let raf = 0

  function currentRx() {
    const v = parseFloat(stage.style.getPropertyValue('--rx'))
    return Number.isFinite(v) ? v : Rx
  }

  function update() {
    const rx = currentRx()
    cards.forEach((card, i) => {
      const theta = currentAngle + (i * Math.PI * 2) / total
      const x = Math.sin(theta) * rx
      const y = Math.cos(theta) * Ry
      const z = Math.cos(theta) * Rz
      const t = (z + Rz) / (2 * Rz)
      const scale = 0.72 + 0.38 * t
      const opacity = 0.4 + 0.6 * t
      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`
      card.style.opacity = String(opacity)
      card.style.zIndex = String(Math.round(t * 100))
    })
  }

  function animate() {
    if (!isDragging && !isHovered && activeIndex === -1) targetAngle += 0.0008
    currentAngle += (targetAngle - currentAngle) * 0.07
    update()
    raf = requestAnimationFrame(animate)
  }

  const handleMove = (e) => {
    if (!isDragging) return
    const dx = e.clientX - startX
    targetAngle += dx * 0.005
    startX = e.clientX
  }
  const handleUp = () => { isDragging = false }
  const handleLeave = () => { isHovered = false }

  stage.addEventListener('pointerdown', (e) => {
    isDragging = true
    startX = e.clientX
  })
  window.addEventListener('pointermove', handleMove)
  window.addEventListener('pointerup', handleUp)
  window.addEventListener('pointercancel', handleUp)
  stage.addEventListener('pointerleave', handleLeave)

  cards.forEach((card, i) => {
    card.addEventListener('mouseenter', () => { isHovered = true })
    card.addEventListener('mouseleave', () => { isHovered = false })
    card.addEventListener('click', () => {
      const currentMod = ((currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
      const targetDelta = -(i * ((Math.PI * 2) / total)) - currentMod
      targetAngle += Math.atan2(Math.sin(targetDelta), Math.cos(targetDelta))
      activeIndex = i
      cards.forEach((c, j) => c.classList.toggle('is-active', j === i))
      const href = card.dataset.href
      if (href) launchCard(card, href)
    })
  })

  // 立即布置一次椭圆，保证任何时候（含从详情页返回）卡牌都有初始轨道定位。
  // 这里不立即启动 rAF：等 requestAnimationFrame 空闲帧再开，避免和新 DOM 布局冲突。
  update()
  requestAnimationFrame(() => {
    if (!raf) raf = requestAnimationFrame(animate)
  })

  // 响应式：半径随舞台宽度伸缩，并自我限幅避免卡牌溢出舞台
  const onResize = () => {
    const w = stage.clientWidth
    const rx = Math.max(150, Math.min(w * 0.37, w / 2 - 75))
    stage.style.setProperty('--rx', String(rx))
  }
  onResize()
  window.addEventListener('resize', onResize)

  // 卸载清理（SPA 路由切换时）
  return () => {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
    window.removeEventListener('pointermove', handleMove)
    window.removeEventListener('pointerup', handleUp)
    window.removeEventListener('pointercancel', handleUp)
    window.removeEventListener('resize', onResize)
  }
}

/* 点击塔罗牌：只留一圈边框，从卡牌的竖向比例舒展成整屏的横向比例；铺满后切换路由
   （此时内容已瞬时就位），边框再淡出，让详情内容从后面缓缓浮现。
   这条路径不走 View Transition —— 需要「只取边框」且长宽比能自由变化。 */
function launchCard(card, href) {
  const root = document.documentElement
  if (root.classList.contains('frame-launching')) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.location.hash = href
    return
  }

  const r = card.getBoundingClientRect()
  const frame = document.createElement('div')
  frame.className = 'page-frame'
  frame.style.left = `${r.left}px`
  frame.style.top = `${r.top}px`
  frame.style.width = `${r.width}px`
  frame.style.height = `${r.height}px`
  document.body.appendChild(frame)
  root.classList.add('frame-launching')

  // 强制一次样式计算：新节点若不先「落地」初始尺寸，同帧修改不会触发 transition
  void frame.offsetWidth
  frame.style.left = '0px'
  frame.style.top = '0px'
  frame.style.width = '100vw'
  frame.style.height = '100vh'
  frame.style.borderRadius = '0px'

  setTimeout(() => {
    window.location.hash = href
    frame.classList.add('is-out')
  }, 560)

  setTimeout(() => {
    frame.remove()
    root.classList.remove('frame-launching')
  }, 1560)
}
