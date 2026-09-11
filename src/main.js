import '@fontsource-variable/inter'
import '@fontsource-variable/syne'
import '@fontsource-variable/jetbrains-mono'
import { App } from './App.js'
import { initNav, initReveal, initOrbit } from './main.reveal.js'
import './style.css'

document.documentElement.classList.add('js')

const appEl = document.querySelector('#app')

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lang = 'zh'
try {
  const saved = localStorage.getItem('lang')
  if (saved === 'zh' || saved === 'en') lang = saved
} catch {}

let route = location.hash || '#/'

let cleanupOrbit = null
let cleanupDeck = null

function bindDeck() {
  const modal = document.querySelector('[data-deck-modal]')
  const openers = document.querySelectorAll('[data-open-deck]')
  if (!modal) return
  const open = () => {
    modal.classList.add('is-open')
    document.body.style.overflow = 'hidden'
  }
  const close = () => {
    modal.classList.remove('is-open')
    document.body.style.overflow = ''
  }
  const onClickCard = (card) => () => {
    const href = card.dataset.href
    close()
    setTimeout(() => { window.location.hash = href }, 60)
  }
  openers.forEach((b) => b.addEventListener('click', open))
  modal.querySelectorAll('[data-deck-close]').forEach((b) => b.addEventListener('click', close))
  modal.querySelectorAll('[data-href]').forEach((card) => {
    card.addEventListener('click', onClickCard(card))
  })
  // Esc 关闭
  const onKey = (e) => { if (e.key === 'Escape') close() }
  window.addEventListener('keydown', onKey)
  return () => window.removeEventListener('keydown', onKey)
}

function render() {
  // 卡牌「边框舒展」路径自带浮层动画，跳过 View Transition，
  // 但要 instantReveal：内容瞬时就位，再由边框淡出把它「缓缓浮现」出来。
  const frameLaunching = document.documentElement.classList.contains('frame-launching')
  if (!document.startViewTransition || prefersReducedMotion || frameLaunching) {
    renderNow(frameLaunching, frameLaunching)
    return
  }
  const t = document.startViewTransition(() => {
    document.documentElement.classList.add('vt-instant')
    renderNow(true)
  })
  // ready / finished 在转场被跳过或中止时会 reject，这里吞掉，避免控制台噪声
  t.ready.catch(() => {})
  t.finished.catch(() => {}).finally(() => document.documentElement.classList.remove('vt-instant'))
}

/* 转场期间把首屏内的元素直接置为可见：否则新页面快照时它们还是 opacity:0，
   交叉淡入会淡成一片空白。配合 html.vt-instant / html.frame-launching 关掉过渡，做到瞬时可见。
   all=true（卡牌边框路径）时连折叠线以下的也一并置为可见——该路径的入场交给
   "睁眼"虚化动画，不再让任何元素事后从下方滑入。 */
function revealNow(all) {
  const vh = window.innerHeight
  document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
    if (all) {
      el.classList.add('is-visible')
      return
    }
    const r = el.getBoundingClientRect()
    if (r.top < vh && r.bottom > 0) el.classList.add('is-visible')
  })
}

function renderNow(instantReveal, revealAll) {
  appEl.innerHTML = App(lang, route)
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  if (cleanupOrbit) { cleanupOrbit(); cleanupOrbit = null }
  if (cleanupDeck) { cleanupDeck(); cleanupDeck = null }
  initNav()
  initReveal()
  cleanupDeck = bindDeck() || null
  // 首页视图（含作品区轨道）适用于「非项目详情」的任何路由（含 #/work 这类锚点回跳）
  const isHomeView = !route.startsWith('#/project/')
  if (isHomeView) {
    cleanupOrbit = initOrbit()
  }

  // 回到主页/首次进入时，清除可能残留的 body overflow 锁定
  document.body.style.overflow = ''
  const isTop = route === '#/' || route === '' || route.startsWith('#/project/')
  if (isTop) {
    scrollTopInstant()
  } else {
    // #/work、#/about、#/contact 等：Home 里滚动到对应区块
    const id = route.slice(2)
    requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ block: 'start' })
    })
  }
  if (instantReveal) revealNow(revealAll)
}

function scrollTopInstant() {
  document.documentElement.style.scrollBehavior = 'auto'
  window.scrollTo(0, 0)
  document.documentElement.style.scrollBehavior = ''
}

function onHashChange() {
  route = location.hash || '#/'
  render()
}

window.addEventListener('hashchange', onHashChange)

appEl.addEventListener('click', (e) => {
  const toggle = e.target.closest('[data-lang-toggle]')
  if (!toggle) return
  lang = lang === 'zh' ? 'en' : 'zh'
  try {
    localStorage.setItem('lang', lang)
  } catch {}
  render()
})

render()
