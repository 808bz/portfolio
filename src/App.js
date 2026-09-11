import content from './content.json'
const { CONTENT, PROJECTS, EXPERIENCE, ABOUT, CONTACT, FOOTER, CB_CASE, SENTIMENT_CASE, GAME_CASE, MC_CASE, STARRAIL_CASE, ACCOUNT_CASE, HERO } = content

const BASE = import.meta.env.BASE_URL

/* ------------------------------------------------------------------ *
 *  Rendering.  lang is passed in; L(obj) picks zh/en.
 * ------------------------------------------------------------------ */

export function App(lang, route = '#/') {
  const L = (v) => (typeof v === 'object' ? v[lang] : v)
  document.title = `${L(CONTENT.brand)} — ${L(CONTENT.roleLine)}`

  const isProject = route.startsWith('#/project/')
  const project = isProject ? PROJECTS.find((p) => `#/project/${p.slug}` === route) : null
  const view = project
    ? project.slug === 'cb-biliagent'
      ? CbCase(CB_CASE, project, L)
      : project.slug === 'bili-sentiment'
        ? CbCase(SENTIMENT_CASE, project, L)
        : project.slug === 'game-live-ops'
          ? CbCase(GAME_CASE, project, L)
          : project.slug === 'minecraft-ecosystem'
            ? CbCase(MC_CASE, project, L)
            : project.slug === 'starrail-koc'
              ? CbCase(STARRAIL_CASE, project, L)
              : project.slug === 'personal-accounts'
                ? CbCase(ACCOUNT_CASE, project, L)
                : CaseStudy(project, L)
    : Home(L)

  return `
    ${Nav(lang)}
    <main>
      ${view}
    </main>
    ${Footer(L)}
    ${DeckModal(L)}
  `
}

function DeckModal(L) {
  const cn = PROJECTS.length
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
  const cards = PROJECTS.map((p, i) => {
    const o = p.outcome || {}
    return `
    <div class="deck-modal__card" data-href="#/project/${p.slug}">
      <div class="deck-modal__card-top">
        <span class="deck-modal__kicker">${L(p.category)}</span>
        <span class="deck-modal__num">${p.no}</span>
      </div>
      <h4 class="deck-modal__title">${L(p.title)}</h4>
      <p class="deck-modal__brief">${L(p.brief)}</p>
      <div class="deck-modal__footer">
        <span class="deck-modal__metric">${o.value || p.no}</span>
        <span class="deck-modal__sub">${o.caption ? L(o.caption) : ''}</span>
        <span class="deck-modal__roman">${roman[i] || String(i + 1)}</span>
      </div>
    </div>`
  }).join('')
  return `
  <div class="deck-modal" data-deck-modal role="dialog" aria-modal="true" aria-label="${L({ zh: '塔罗牌盒', en: 'Tarot deck' })}">
    <div class="deck-modal__backdrop" data-deck-close></div>
    <div class="deck-modal__panel">
      <div class="deck-modal__head">
        <div>
          <span class="deck-modal__eyebrow">${L({ zh: 'TAROT DECK BOX', en: 'TAROT DECK BOX' })}</span>
          <h3 class="deck-modal__heading">${L({ zh: '塔罗牌盒 · 全牌检视', en: 'Tarot Deck · Full spread' })}</h3>
        </div>
        <button class="deck-modal__close" type="button" data-deck-close aria-label="Close">✕ ${L({ zh: '关闭', en: 'Close' })}</button>
      </div>
      <div class="deck-modal__grid">
        ${cards}
      </div>
    </div>
  </div>
  `
}

function img(file) {
  return file ? `${BASE}content/${file}` : null
}

function Nav(lang) {
  const L = (v) => v[lang]
  const links = [
    { label: L({ zh: '首页', en: 'Home' }), hash: '#/' },
    { id: 'work', label: L(CONTENT.navWork), hash: '#/work' },
    { id: 'about', label: L(CONTENT.navAbout), hash: '#/about' },
    { id: 'contact', label: L(CONTENT.navContact), hash: '#/contact' },
  ]
  return `
  <header class="nav">
    <div class="container nav__inner">
      <nav class="nav__right" aria-label="Primary">
        ${links.map((s) => `<a class="nav__link" href="${s.hash}">${s.label}</a>`).join('')}
        <button class="nav__toggle" data-lang-toggle>${L(CONTENT.langLabel)}</button>
      </nav>
    </div>
  </header>
  `
}

function Hero(L) {
  const s = content.HERO_SETTINGS || {}
  const H = HERO || {}
  const shadow = s.nameShadow ? `${s.shadowSize}px ${s.shadowSize}px 0 ${s.shadowColor}` : 'none'
  const style = [
    `--hero-size:${s.nameSize}px`,
    `--hero-color:${s.nameColor}`,
    `--hero-shadow:${shadow}`,
    `--hero-stmt-color:${s.statementColor}`,
    `--hero-stmt-size:${s.statementSize}px`,
  ].join(';')
  const tags = (H.tags || [])
    .map(
      (t, i) => `
    <div class="hero-tag-box hero-tag-box--${i + 1}">
      <span class="hero-tag hero-tag--${i + 1}">
        <span class="hero-tag__tri" aria-hidden="true"></span>
        <span class="hero-tag__t hero-tag__t--w">${L(t)}</span>
        <span class="hero-tag__t hero-tag__t--r" aria-hidden="true">${L(t)}</span>
        <span class="hero-tag__t hero-tag__t--r--stroke" aria-hidden="true">${L(t)}</span>
      </span>
    </div>`
    )
    .join('')
  const badge = L(H.badge)
  const role = L(H.tagline)
  const stmt = L(CONTENT.statement)
  return `
  <section class="hero" id="hero" style="${style}">
    <video class="hero__video" autoplay muted playsinline loop aria-hidden="true"
      src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4"></video>
    <div class="container">
      <div class="hero__grid">
        <div class="hero__left">
          <span class="hero__badge" data-reveal>
            <svg class="hero__badge-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z"/>
            </svg>
            ${badge}
          </span>
          <div class="hero__name-mask" data-reveal="mask" data-reveal-delay="1">
            <h1 class="hero__name">${L(CONTENT.brand)}</h1>
          </div>
          <div class="hero__statement" data-reveal data-reveal-delay="2">
            <p>${stmt}</p>
          </div>
        </div>
        <div class="hero__right" data-reveal data-reveal-delay="2">${tags}</div>
      </div>
      <div class="hero__divider" data-reveal data-reveal-delay="2">
        <div class="hero__divider-rule"></div>
      </div>
    </div>
  </section>
  `
}

function Home(L) {
  return `
    ${Hero(L)}
    ${Work(L)}
    ${Experience(L)}
    ${AboutSection(L)}
    ${Contact(L)}
  `
}

function Work(L) {
  const title = L(CONTENT.selectedWork)
  const note = L({ zh: '鼠标悬停翻牌 · 点击卡牌查看详情', en: 'Hover to flip · Click a card for details' })
  const cn = PROJECTS.length
  return `
  <section id="work" class="work">
    <div class="container">
      <div class="section-head" data-reveal>
        <p class="eyebrow">${cn} Projects</p>
        <h2 class="h2">${title}</h2>
      </div>

      <div class="work__deck" data-reveal>
        <div class="work__stage" id="work-stage">
          <svg class="work__orbits" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="480" cy="280" rx="430" ry="76" fill="none" stroke="#9aa0ab" stroke-width="1.8" stroke-dasharray="6 6" stroke-opacity="0.30"/>
            <ellipse cx="480" cy="280" rx="262" ry="47" fill="none" stroke="#7d7d83" stroke-width="1" stroke-opacity="0.18"/>
            <line x1="50" y1="280" x2="910" y2="280" stroke="#7d7d83" stroke-width="0.8" stroke-dasharray="2 4" stroke-opacity="0.20"/>
            <circle cx="50" cy="280" r="3" fill="#9aa0ab"/>
            <circle cx="910" cy="280" r="3" fill="#9aa0ab"/>
          </svg>

          <div class="work__moon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" fill="#f2f2f4"/>
            </svg>
          </div>

          <div class="work__cards" id="work-cards">
            ${PROJECTS.map((p, i) => WorkCard(p, L, i)).join('')}
          </div>
        </div>
        <p class="work__deck-note">${note}</p>
        <div class="work__deck-btn">
          <button class="hero__btn work__deck-btn-main" type="button" data-open-deck>
            <span>${L({ zh: '塔罗牌盒', en: 'Tarot Deck' })}</span>
            <span class="hero__btn-arrow">↗</span>
          </button>
        </div>
      </div>
    </div>
  </section>
  `
}

function WorkCard(p, L, i) {
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i] || String(i + 1)
  return `
  <div class="work__card" data-slug="${p.slug}" data-index="${i}" data-href="#/project/${p.slug}">
    <div class="work__flipper">
      <div class="work__face work__face--back">
        <div class="work__card-back">
          <div class="work__card-back-in">
            <div class="work__card-back-svg">
              <svg viewBox="0 0 170 250" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="168" height="248" stroke="#d6dae2" stroke-width="1"/>
              <rect x="5" y="5" width="160" height="240" stroke="#9aa0ab" stroke-width="0.75" stroke-dasharray="3 3"/>
              <circle class="orbit" cx="85" cy="125" r="34"/>
              <circle class="orbit orbit--accent" cx="85" cy="125" r="28"/>
              <circle class="dot" cx="85" cy="125" r="6"/>
              <path class="bar" d="M85 82 L85 168 M42 125 L128 125 M54 94 L116 156 M54 156 L116 94"/>
              <path class="moon-crescent" d="M70 34 A 15 15 0 0 0 100 34 A 10 10 0 0 1 70 34 Z"/>
              <path class="moon-crescent" d="M70 216 A 15 15 0 0 1 100 216 A 10 10 0 0 0 70 216 Z"/>
              <polygon points="16,16 22,22 16,28 10,22" fill="#9aa0ab"/>
              <polygon points="154,16 160,22 154,28 148,22" fill="#9aa0ab"/>
              <polygon points="16,222 22,228 16,234 10,228" fill="#9aa0ab"/>
              <polygon points="154,222 160,228 154,234 148,228" fill="#9aa0ab"/>
              <line x1="85" y1="44" x2="85" y2="82" stroke="#d6dae2" stroke-width="0.75" stroke-dasharray="2 2"/>
              <line x1="85" y1="168" x2="85" y2="206" stroke="#d6dae2" stroke-width="0.75" stroke-dasharray="2 2"/>
            </svg>
            </div>
          </div>
        </div>
      </div>
      <div class="work__face work__face--front">
        <div class="work__card-front">
          <span class="work__card-kicker">${L(p.category)}</span>
          <h3 class="work__card-title">${L(p.title)}</h3>
          <div class="work__card-roman">${roman}</div>
        </div>
      </div>
    </div>
  </div>
  `
}

function Visual(p, L, ratio) {
  const src = img(p.image)
  if (src) {
    return `
    <figure class="figure ${ratio} reveal-img" data-reveal>
      <span class="figure__media figure__media--img">
        <img class="figure__img" loading="lazy" alt="${L(p.title)}" src="${src}" />
      </span>
    </figure>
    `
  }
  return `
    <figure class="figure ${ratio} reveal-img" data-reveal>
      <span class="figure__media">
        <span class="figure__label">${p.no} — ${L(p.category)}</span>
      </span>
    </figure>
  `
}

function CaseStudy(p, L) {
  const figs = [Visual(p, L, 'figure--ratio-169')]
  const src2 = img(p.image2)
  if (src2) {
    figs.push(`
      <figure class="figure figure--ratio-169 reveal-img" data-reveal>
        <span class="figure__media figure__media--img">
          <img class="figure__img" loading="lazy" alt="${L(p.title)}" src="${src2}" />
        </span>
      </figure>
    `)
  }
  return `
  <section class="case" id="detail">
    <div class="container">
      <a class="case__back" href="#/work" data-reveal>${L(CONTENT.back)}</a>
      <header class="case__intro" data-reveal>
        <p class="eyebrow">${p.no} — ${L(p.category)}</p>
        <h1 class="display-sm">${L(p.title)}</h1>
        <p class="case__lead">${L(p.brief)}</p>
      </header>
      ${figs.join('')}
      <div class="case__grid">
        <div class="case__block" data-reveal>
          <h2 class="case__label">${L(CONTENT.core)}</h2>
          <ul class="points">
            ${p.points.map((pt) => `<li>${L(pt)}</li>`).join('')}
          </ul>
        </div>
        <div class="case__block" data-reveal>
          <h2 class="case__label">${L(CONTENT.role)}</h2>
          <p class="case__role">${L(p.roleFull)}</p>
        </div>
      </div>
      <div class="outcome" data-reveal>
        <p class="eyebrow">${L(CONTENT.outcome)}</p>
        <p class="outcome__number">${p.outcome.value}</p>
        <p class="outcome__caption">${L(p.outcome.caption)}</p>
      </div>
    </div>
  </section>
  `
}

function Experience(L) {
  return `
  <section id="experience" class="experience">
    <div class="container">
      <div class="section-head" data-reveal>
        <p class="eyebrow">Experience</p>
        <h2 class="h2">${L(CONTENT.experienceTitle)}</h2>
      </div>
      ${EXPERIENCE.map(
        (e) => `
      <div class="exp" data-reveal>
        <div class="exp__head grid">
          <p class="exp__no">${e.no}</p>
          <div class="exp__title">
            <h3 class="exp__org">${L(e.org)}</h3>
            <p class="exp__role">${L(e.role)}</p>
          </div>
          <p class="exp__period">${L(e.period)}</p>
        </div>
        <ul class="exp__list">
          ${e.highlights.map((h) => `<li>${L(h)}</li>`).join('')}
        </ul>
      </div>
      `
      ).join('')}
    </div>
  </section>
  `
}

function AboutSection(L) {
  const skills = ABOUT.skills.map((s) => `<span class="skills__item">${L(s)}</span>`).join('')
  return `
  <section id="about" class="about">
    <div class="container container--text">
      <p class="eyebrow" data-reveal>${L(CONTENT.aboutTitle)}</p>
      <h2 class="h2" data-reveal data-reveal-delay="1">${L(ABOUT.heading)}</h2>
      <p class="about__body" data-reveal data-reveal-delay="2">${L(ABOUT.body)}</p>
      <div class="about__meta" data-reveal>
        <p class="about__edu">${L(ABOUT.education)} <span class="muted">· ${L(ABOUT.period)}</span></p>
      </div>
      <div class="skills" data-reveal>${skills}</div>
    </div>
  </section>
  `
}

function Contact(L) {
  return `
  <section id="contact" class="contact">
    <div class="container container--text">
      <p class="eyebrow" data-reveal>${L(CONTENT.navContact)}</p>
      <h2 class="display-sm" data-reveal data-reveal-delay="1">${L(CONTACT.heading)}</h2>
      <div class="contact__links" data-reveal data-reveal-delay="2">
        <div class="contact__item">
          <p class="contact__label">Email</p>
          <a class="contact__value" href="mailto:${CONTACT.email}">${CONTACT.email}</a>
        </div>
        <div class="contact__item">
          <p class="contact__label">Phone</p>
          <span class="contact__value">${CONTACT.phone}</span>
        </div>
        <div class="contact__item">
          <p class="contact__label">${L(CONTENT.intent)}</p>
          <span class="contact__value">${L(CONTACT.intent)}</span>
        </div>
      </div>
    </div>
  </section>
  `
}

function Footer(L) {
  return `
  <footer class="footer">
    <div class="container footer__inner">
      <span>© 2026 ${L(CONTENT.brand)} — ${L(FOOTER.note)}</span>
      <a href="#/">${L(FOOTER.top)}</a>
    </div>
  </footer>
  `
}

/* ------------------------------------------------------------------ *
 *  CB-BiliAgent custom case study
 * ------------------------------------------------------------------ */

function CbCase(caseData, project, L) {
  const c = caseData
  return `
  <section class="case cb" id="detail">
    <div class="container">
      <a class="case__back" href="#/work" data-reveal>${L(CONTENT.back)}</a>

      ${CbHero(c.hero, L)}
      ${c.stages.map((st) => renderStage(st, L)).join('')}
      ${c.limits ? CbLimits(c.limits, L) : ''}
      ${CbFinal(c.final, L)}
      ${c.tech ? CbTech(c.tech, L) : ''}
    </div>
  </section>
  `
}

function CbHero(hero, L) {
  const tags = hero.tags.map((t) => `<li class="tag">${L(t)}</li>`).join('')
  return `
  <header class="cb-hero" data-reveal>
    <p class="eyebrow">${L(hero.kicker)}</p>
    <h1 class="display-sm cb-hero__title">${L(hero.title)}</h1>
    <p class="cb-hero__sub">${L(hero.sub)}</p>
    <p class="cb-hero__intro">${L(hero.intro)}</p>
    <ul class="cb-tags">${tags}</ul>
    <div class="cb-meta">
      <div class="cb-meta__item">
        <span class="cb-meta__k">ROLE</span>
        <span class="cb-meta__v">${L(hero.role)}</span>
      </div>
      <div class="cb-meta__item">
        <span class="cb-meta__k">CONTEXT</span>
        <span class="cb-meta__v">${L(hero.context)}</span>
      </div>
    </div>
  </header>
  `
}

function FigureCB(file, caption, L) {
  const src = img(file)
  if (!src) return ''
  return `
  <figure class="figure figure--ratio-169 reveal-img" data-reveal>
    <span class="figure__media figure__media--img">
      <img class="figure__img" loading="lazy" alt="${caption ? L(caption) : ''}" src="${src}" />
    </span>
  </figure>
  `
}

function FlowStrip(flow, L) {
  return `
  <div class="cb-flow">${flow
    .map((f) => `<span class="cb-flow__item">${L(f)}</span>`)
    .join('<span class="cb-flow__arrow">→</span>')}</div>
  `
}

/* 时序箭头（版本时间轴）：一排节点 + 箭头推进，像 PPT 的版本演进 */
function CbTimelineV(st, L) {
  const items = (st.timeline || [])
    .map(
      (t) => `
    <div class="cb-tl__item">
      <span class="cb-tl__tag">${L(t.tag)}</span>
      <h3 class="cb-tl__t">${L(t.t)}</h3>
      <p class="cb-tl__d">${L(t.d)}</p>
    </div>`
    )
    .join('<span class="cb-tl__arrow" aria-hidden="true">→</span>')
  return `<div class="cb-tl">${items}</div>
  ${st.summary ? `<p class="cb-insight">${L(st.summary)}</p>` : ''}`
}

/* 金字塔分层激励：三层梯形堆叠，塔尖=头部、塔基=尾部 */
function CbPyramidV(st, L) {
  const tiers = (st.pyramid || [])
    .map(
      (p, i) => `
    <div class="cb-pyr__tier cb-pyr__tier--${i + 1}">
      <span class="cb-pyr__tag">${L(p.t)}</span>
      <span class="cb-pyr__kind">${L(p.kind)}</span>
      <span class="cb-pyr__goal">${L(p.goal)}</span>
    </div>`
    )
    .join('')
  return `<div class="cb-pyr">${tiers}</div>
  ${st.summary ? `<p class="cb-insight">${L(st.summary)}</p>` : ''}`
}

function stageHead(st, L) {
  return `
  <div class="cb-sec__head">
    <p class="eb">${st.no} — ${L(st.kicker)}</p>
    <h2 class="cb-heading">${L(st.title)}</h2>
    <p class="cb-body">${L(st.body)}</p>
  </div>`
}

function renderStage(st, L) {
  let visual = ''
  if (st.pyramid) visual = CbPyramidV(st, L)
  else if (st.timeline) visual = CbTimelineV(st, L)
  else if (st.cases) visual = CbCasesV(st, L)
  else if (st.features) visual = CbWorkbenchV(st, L)
  else if (st.pains) visual = CbPainsV(st, L)
  else if (st.strategies) visual = CbQualityV(st, L)
  else if (st.example) visual = CbExampleV(st, L)
  else if (st.flow) visual = FlowStrip(st.flow, L)
  else if (st.stats) visual = CbStatsV(st, L)
  if (st.image && !st.timeline && !st.pyramid && !st.cases && !st.features && !st.pains && !st.strategies && !st.example && !st.stats) {
    visual += FigureCB(st.image, st.imageCaption, L)
  }
  if (st.link) {
    visual += `<a class="cb-link" href="${st.link.href}">${L(st.link.label)}</a>`
  }
  return `<section class="cb-sec" data-reveal>${stageHead(st, L)}${visual}</section>`
}

function CbStatsV(st, L) {
  return `
  <div class="cb-stats">${st.stats
    .map(
      (s) => `
    <div class="cb-stat">
      <span class="cb-stat__v">${s.v}</span>
      <span class="cb-stat__l">${L(s.label)}</span>
    </div>`
    )
    .join('')}</div>
  ${FigureCB(st.image, st.imageCaption, L)}
  `
}

function CbExampleV(st, L) {
  return `
  <div class="cb-example">
    <div class="cb-ex">
      <span class="cb-ex__k">${L({ zh: 'Whisper 识别', en: 'Whisper heard' })}</span>
      <span class="cb-ex__v cb-ex__v--wrong">${L(st.example.wrong)}</span>
    </div>
    <span class="cb-ex__arrow">→</span>
    <div class="cb-ex">
      <span class="cb-ex__k">${L({ zh: '正确歌词', en: 'Actual lyric' })}</span>
      <span class="cb-ex__v">${L(st.example.right)}</span>
    </div>
  </div>
  <p class="cb-note">${L(st.example.note)}</p>
  <p class="cb-insight">${L(st.insight)}</p>
  `
}

function CbQualityV(st, L) {
  return `
  <div class="cb-compare">${st.strategies
    .map(
      (c) => `
    <div class="cb-compare__col">
      <p class="cb-compare__head">${L(c.head)}</p>
      <p class="cb-compare__body">${L(c.body)}</p>
    </div>`
    )
    .join('')}</div>
  <p class="cb-note">${L(st.prompt)}</p>
  <div class="cb-beforeafter">
    <span class="cb-ba__k">${L({ zh: 'Before', en: 'Before' })}</span>
    <span class="cb-ba__v">${L(st.before)}</span>
    <span class="cb-ba__arrow">→</span>
    <span class="cb-ba__k">${L({ zh: 'After', en: 'After' })}</span>
    <span class="cb-ba__v">${L(st.after)}</span>
  </div>
  <p class="cb-insight">${L(st.takeaway)}</p>
  `
}

function CbWorkbenchV(st, L) {
  return `
  <div class="cb-feats">${st.features
    .map(
      (f) => `
    <div class="cb-feat">
      <span class="cb-feat__n">${f.n}</span>
      <h3 class="cb-feat__t">${L(f.t)}</h3>
      <p class="cb-feat__d">${L(f.d)}</p>
    </div>`
    )
    .join('')}</div>
  ${st.summary ? `<p class="cb-insight">${L(st.summary)}</p>` : ''}
  ${FigureCB(st.image, st.imageCaption, L)}
  `
}

function CbCasesV(st, L) {
  return `
  <div class="cb-cases">${st.cases
    .map(
      (c) => `
    <div class="cb-case">
      <span class="cb-case__n">${c.n}</span>
      <h3 class="cb-case__t">${L(c.t)}</h3>
      <div class="cb-case__row">
        <span class="cb-case__l">${L({ zh: '问题', en: 'Problem' })}</span>
        <span class="cb-case__v">${L(c.p)}</span>
      </div>
      <div class="cb-case__row">
        <span class="cb-case__l">${L({ zh: '解决', en: 'Fix' })}</span>
        <span class="cb-case__v">${L(c.s)}</span>
      </div>
      <p class="cb-note">Technical Note · ${c.tech}</p>
    </div>`
    )
    .join('')}</div>
  ${st.loop ? `<p class="cb-loop">${L(st.loop)}</p>` : ''}
  ${st.summary ? `<p class="cb-insight">${L(st.summary)}</p>` : ''}
  `
}

function CbPainsV(st, L) {
  return `
  <div class="cb-feats">${st.pains
    .map(
      (p) => `
    <div class="cb-feat">
      <span class="cb-feat__n">${p.n}</span>
      <h3 class="cb-feat__t">${L(p.t)}</h3>
      <p class="cb-feat__d">${L(p.d)}</p>
    </div>`
    )
    .join('')}</div>
  ${st.summary ? `<p class="cb-insight">${L(st.summary)}</p>` : ''}
  ${FigureCB(st.image, st.imageCaption, L)}
  `
}

function CbFinal(final, L) {
  return `
  <section class="cb-sec cb-final" data-reveal>
    <p class="eb">${L(final.kicker)}</p>
    <h2 class="cb-final__title">${L(final.title)}</h2>
    <p class="cb-body cb-final__body">${L(final.body)}</p>
    ${FlowStrip(final.flow, L)}
    ${final.image ? FigureCB(final.image, final.imageCaption, L) : ''}
    <p class="cb-final__gain">${L(final.gain)}</p>
  </section>
  `
}

/* 局限与取舍：坦率交代这套东西的边界，不走“全是我做得好”的展示逻辑 */
function CbLimits(limits, L) {
  return `
  <section class="cb-sec cb-limits" data-reveal>
    <p class="eb">${L({ zh: '局限与取舍', en: 'Limits & trade-offs' })}</p>
    <h2 class="cb-heading">${L(limits.title)}</h2>
    <div class="cb-limits__grid">
      ${(limits.items || [])
        .map(
          (it) => `
      <div class="cb-limit">
        <span class="cb-limit__k">${L(it.k)}</span>
        <p class="cb-limit__v">${L(it.v)}</p>
      </div>`
        )
        .join('')}
    </div>
  </section>
  `
}

function CbTech(tech, L) {
  return `
  <div class="cb-tech" data-reveal>
    <p class="eb">${L({ zh: '技术栈', en: 'Tech stack' })}</p>
    <p class="cb-tech__list">${L(tech)}</p>
  </div>
  `
}
