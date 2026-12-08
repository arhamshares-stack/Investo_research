import { useState } from 'react'
import { DISCIPLINE, FORT } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

function FortCard({ f, style }) {
  return (
    <article id={f.id} className={`fort-card fc-${f.tone}`} style={style}>
      <h3 aria-label={`${f.pre}${f.letter}${f.post}`}>
        {f.pre}
        <span className="fc-letter">{f.letter}</span>
        {f.post}
      </h3>
      <p className="fc-ex">
        <strong>What it examines:</strong> {f.examines}
      </p>
      <div className="fc-cols">
        <div className="fc-box">
          <p className="mono fc-lab is-quant">Quantitative indicators may include</p>
          <ul>
            {f.quant.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="fc-box">
          <p className="mono fc-lab is-qual">Qualitative assessment may include</p>
          <ul className="is-qual">
            {f.qual.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="fc-core">
        <strong>Core question:</strong> {f.core}
      </p>
    </article>
  )
}

// "FORT Framework": sticky intro on the left, cards that stack on scroll on the right.
export default function Research() {
  const [tab, setTab] = useState(0)
  const next = (tab + 1) % FORT.length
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
            <p className="fort-note">Note: Indicators and questions may vary by sector, business model, and stage of the cycle.</p>
          </Reveal>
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
          <FortCard key={FORT[tab].id} f={FORT[tab]} />
          <button type="button" className="fort-next" onClick={() => setTab(next)}>
            <span className="mono">
              {tab + 1} / {FORT.length}
            </span>
            Next: {FORT[next].pre}
            {FORT[next].letter}
            {FORT[next].post} <Icon name="arrow" size={14} />
          </button>
        </div>

        {/* Desktop: sticky stacking cards */}
        <div className="fort-stack">
          {FORT.map((f, i) => (
            <FortCard key={f.id} f={f} style={{ '--i': i, zIndex: i + 1 }} />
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
            <p className="navy-quote">Markets and narratives will change. The discipline behind our research should not.</p>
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
