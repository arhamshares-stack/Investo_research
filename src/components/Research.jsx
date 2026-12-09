import { useEffect, useRef, useState } from 'react'
import { DISCIPLINE, FORT } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// Sticky stacking: card i sticks this far from the top of the window.
const STICK_TOP = 100
const STEP = 22
const stickAt = (i) => STICK_TOP + i * STEP

function FortCard({ f, i, cardRef, style }) {
  return (
    <article ref={cardRef} id={f.id} className={`fort-card fc-${f.tone}`} style={style}>
      {cardRef && <i className="fc-shade" aria-hidden="true" />}
      <header className="fc-head">
        <span className="fc-tile" aria-hidden="true">
          {f.letter}
        </span>
        <div className="fc-title">
          <h3 aria-label={`${f.pre}${f.letter}${f.post}`}>
            {f.pre}
            <span className="fc-letter">{f.letter}</span>
            {f.post}
          </h3>
          <p className="fc-ex">
            <strong>What it examines:</strong> {f.examines}
          </p>
        </div>
        <span className="mono fc-idx">
          0{i + 1} <span>/ 0{FORT.length}</span>
        </span>
      </header>
      <div className="fc-body">
        <div className="fc-cols">
          <div className="fc-box">
            <p className="mono fc-lab is-quant">
              <Icon name="chart" size={14} /> Quantitative indicators may include
            </p>
            <ul>
              {f.quant.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="fc-box">
            <p className="mono fc-lab is-qual">
              <Icon name="search" size={14} /> Qualitative assessment may include
            </p>
            <ul className="is-qual">
              {f.qual.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="fc-core">
          <strong>Core question</strong>
          {f.core}
        </p>
      </div>
    </article>
  )
}

// "FORT Framework": sticky intro and pillar index on the left, a deck of cards that stack on scroll on the right.
export default function Research() {
  const [tab, setTab] = useState(0) // mobile switcher
  const [active, setActive] = useState(0) // desktop: card currently on top
  const cards = useRef([])
  const marks = useRef([])
  const next = (tab + 1) % FORT.length

  // As each card slides over the previous one, the covered card eases back (scale + fade) like a deck.
  useEffect(() => {
    let raf = 0
    let last = -1
    const prev = [] // last values written, so unchanged cards are not touched
    const update = () => {
      raf = 0
      const els = cards.current.filter(Boolean)
      if (!els.length || els[0].offsetParent === null) return // hidden on small screens
      // Read every position first, then write: mixing the two forces a layout per card (the old lag).
      const rects = els.map((el) => el.getBoundingClientRect())
      const line = window.innerHeight * 0.45
      let top = 0
      rects.forEach((r, i) => {
        const n = rects[i + 1]
        const p = n ? Math.min(1, Math.max(0, (r.bottom - n.top) / (r.height - STEP))) : 0
        if (r.top <= line) top = i
        const q = Math.round(p * 200) / 200
        if (prev[i] === q) return
        prev[i] = q
        els[i].style.transform = `translate3d(0,0,0) scale(${1 - q * 0.06})`
        const shade = els[i].querySelector('.fc-shade')
        if (shade) shade.style.opacity = (q * 0.5).toFixed(3)
      })
      if (top !== last) setActive((last = top))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const goTo = (i) => marks.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section id="fort" className="band band-soft fort">
      <div className="container fort-grid">
        <div className="fort-aside">
          <Reveal>
            <span className="badge badge-green">FORT Framework</span>
            <h2 className="h2">
              A consistent framework for <span className="t-green">asking the right questions.</span>
            </h2>
            <p className="lead">
              FORT brings structure to our research by connecting financial evidence, business context, market
              conditions, and emerging opportunities into a disciplined investment view.
            </p>
          </Reveal>
          <Reveal as="ol" delay={80} className="fort-index" aria-label="FORT pillars">
            {FORT.map((f, i) => (
              <li key={f.id}>
                <button
                  type="button"
                  className={`fi-${f.tone} ${active === i ? 'is-on' : ''}`}
                  aria-current={active === i ? 'step' : undefined}
                  onClick={() => goTo(i)}
                >
                  <span className="fi-tile">{f.letter}</span>
                  <span className="fi-txt">
                    <b>
                      {f.pre}
                      {f.letter}
                      {f.post}
                    </b>
                    <small>{f.examines}</small>
                  </span>
                </button>
              </li>
            ))}
          </Reveal>
          <p className="fort-note">
            Note: Indicators and questions may vary by sector, business model, and stage of the cycle.
          </p>
        </div>

        {/* Mobile and tablet: one pillar at a time */}
        <div className="fort-mobile">
          <div className="fort-tabs" role="tablist" aria-label="FORT pillars">
            {FORT.map((f, i) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={tab === i}
                className={tab === i ? 'is-on' : ''}
                onClick={() => setTab(i)}
              >
                <b>{f.letter}</b>
                <span>{f.short}</span>
              </button>
            ))}
          </div>
          <FortCard key={FORT[tab].id} f={FORT[tab]} i={tab} />
          <button type="button" className="fort-next" onClick={() => setTab(next)}>
            <span className="mono">
              {tab + 1} / {FORT.length}
            </span>
            Next: {FORT[next].pre}
            {FORT[next].letter}
            {FORT[next].post} <Icon name="arrow" size={14} />
          </button>
        </div>

        {/* Desktop: sticky stacking deck */}
        <div className="fort-stack">
          {FORT.map((f, i) => (
            <div key={f.id} className="fort-slot">
              <span
                ref={(el) => (marks.current[i] = el)}
                className="fort-mark"
                style={{ scrollMarginTop: stickAt(i) }}
                aria-hidden="true"
              />
              <FortCard
                f={f}
                i={i}
                cardRef={(el) => (cards.current[i] = el)}
                style={{ top: stickAt(i), zIndex: i + 1 }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// "Research Discipline": navy statement card + three principles.
export function Discipline() {
  return (
    <section id="discipline" className="band band-white">
      <div className="container">
        <Reveal className="navy-card">
          <div>
            <span className="badge badge-onnavy">Research Discipline</span>
            <h2>FORT is our research discipline—not a shortcut to an investment decision.</h2>
          </div>
          <div>
            <p>
              Quantitative analysis helps measure and screen. Qualitative research helps interpret and validate. FORT
              connects both through a consistent set of questions—supporting analyst judgement without replacing it or
              automatically determining an investment decision.
            </p>
            <p className="navy-quote">
              Markets and narratives will change. The discipline behind our research should not.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <span className="badge badge-blue">Consistency &amp; Discipline</span>
        </Reveal>
        <div className="tint-grid">
          {DISCIPLINE.map((d, i) => (
            <Reveal key={d.title} delay={i * 70} className={`tint-card tint-${d.tone}`}>
              <span className="mono tint-n">0{i + 1}</span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
