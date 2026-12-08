import { useEffect, useState } from 'react'
import { COMPARE, FIRM, FIT, SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// In-page jumps scroll without touching the URL hash (the hash drives the page router).
const jump = (id) => (e) => {
  e?.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function RiskMeter({ level, label }) {
  return (
    <div className="pp-risk" aria-label={`Risk: ${label}`}>
      <span className="pp-risk-bars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <i key={n} className={n <= level ? 'on' : ''} />
        ))}
      </span>
      <b>{label}</b>
    </div>
  )
}

function ProductBlock({ s, i, onEnquire }) {
  const enquire = (e) => {
    onEnquire(s.name)
    jump('contact')(e)
  }
  return (
    <section id={`pp-${s.id}`} className={`pp-prod tone-${s.color} ${i % 2 ? 'is-flip' : ''}`}>
      <div className="container pp-prod-grid">
        <Reveal className="pp-id">
          <span className="pp-id-n" aria-hidden="true">
            0{i + 1}
          </span>
          <span className="pp-id-icon">
            <Icon name={s.icon} size={26} />
          </span>
          <span className="pp-id-kind">{s.kind}</span>
          <h2>{s.name}</h2>
          <p className="pp-id-quote">“{s.short}”</p>
          <dl className="pp-id-facts">
            <div>
              <dt>Horizon</dt>
              <dd>{s.horizon}</dd>
            </div>
            <div>
              <dt>Structure</dt>
              <dd>{s.structure}</dd>
            </div>
            <div>
              <dt>Risk</dt>
              <dd>
                <RiskMeter level={s.riskLevel} label={s.risk} />
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="pp-body">
          <Reveal>
            <span className="pp-tag">{s.tag}</span>
            <h3 className="pp-h">What is {s.name}?</h3>
            {s.about.map((p) => (
              <p key={p.slice(0, 24)} className="pp-p">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal className="pp-role">
            <span className="pp-role-ic">
              <Icon name="user" size={18} />
            </span>
            <div>
              <b>Who it is for</b>
              <p>{s.role}</p>
            </div>
          </Reveal>

          <Reveal>
            <h4 className="pp-sub">Key highlights</h4>
            <ul className="pp-hl">
              {s.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={16} /> <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h4 className="pp-sub">How it works</h4>
            <ol className="pp-flow">
              {s.process.map((p, n) => (
                <li key={p.t}>
                  <span className="pp-flow-n">{n + 1}</span>
                  <b>{p.t}</b>
                  <p>{p.d}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="pp-actions">
            <a href={`#/product/${s.id}`} className="btn btn-dark btn-sm">
              Full {s.name} details <Icon name="arrow" size={16} />
            </a>
            <a href="#contact" className="link" onClick={enquire}>
              Enquire about {s.name} <Icon name="arrow" size={14} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CompareTable() {
  const [col, setCol] = useState(null)
  const hl = (id) => (col === id ? 'is-hl' : '')
  return (
    <Reveal className="pp-table-wrap">
      <div className="pp-table-scroll">
        <table className="pp-table">
          <thead>
            <tr>
              <th scope="col" className="pp-th-k">
                Parameter
              </th>
              {SERVICES.map((s, i) => (
                <th
                  key={s.id}
                  scope="col"
                  className={`tone-${s.color} ${hl(s.id)}`}
                  onMouseEnter={() => setCol(s.id)}
                  onMouseLeave={() => setCol(null)}
                >
                  <span className="pp-th-n">0{i + 1}</span>
                  <a href={`#/product/${s.id}`}>
                    {s.name} <Icon name="arrow" size={14} />
                  </a>
                  <small>{s.kind}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE.map((r) => (
              <tr key={r.k}>
                <th scope="row">{r.k}</th>
                {SERVICES.map((s) => (
                  <td
                    key={s.id}
                    className={`tone-${s.color} ${hl(s.id)}`}
                    onMouseEnter={() => setCol(s.id)}
                    onMouseLeave={() => setCol(null)}
                  >
                    {r[s.id]}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row">Risk level</th>
              {SERVICES.map((s) => (
                <td
                  key={s.id}
                  className={`tone-${s.color} ${hl(s.id)}`}
                  onMouseEnter={() => setCol(s.id)}
                  onMouseLeave={() => setCol(null)}
                >
                  <RiskMeter level={s.riskLevel} label={s.risk} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="pp-swipe">Swipe sideways to compare all three →</p>
    </Reveal>
  )
}

/* The Products page (#/products): all three research products explained in depth. */
export default function Products({ onEnquire }) {
  useEffect(() => {
    document.title = `Products · ${FIRM.brand}`
    return () => {
      document.title = `${FIRM.brand} | ${FIRM.tagline}`
    }
  }, [])

  return (
    <div className="pp">
      <section className="pp-hero">
        <span className="pp-hero-grid" aria-hidden="true" />
        <span className="pp-hero-glow g1" aria-hidden="true" />
        <span className="pp-hero-glow g2" aria-hidden="true" />
        <div className="container pp-hero-inner">
          <span className="pp-kicker">
            <span className="pill-dot" /> Our research products
          </span>
          <h1>
            Three research products. <span>One discipline.</span>
          </h1>
          <p>
            A monthly stock for long-term compounding, a focused growth portfolio, or sector exposure through ETFs.
            Each product follows the same FORT research process. We provide the research; you invest through your own
            broker and demat account.
          </p>
          <div className="pp-jump">
            {SERVICES.map((s, i) => (
              <a key={s.id} href={`#pp-${s.id}`} className={`pp-jump-card tone-${s.color}`} onClick={jump(`pp-${s.id}`)}>
                <span className="pp-jump-n">0{i + 1}</span>
                <span className="pp-jump-txt">
                  <b>{s.name}</b>
                  <small>{s.kind}</small>
                </span>
                <span className="pp-jump-short">{s.short}</span>
                <Icon name="arrow" size={18} />
              </a>
            ))}
          </div>
          <a href="#pp-compare" className="pp-hero-link" onClick={jump('pp-compare')}>
            Or compare all three side by side <Icon name="arrow" size={14} />
          </a>
        </div>
      </section>

      {SERVICES.map((s, i) => (
        <ProductBlock key={s.id} s={s} i={i} onEnquire={onEnquire} />
      ))}

      <section id="pp-compare" className="section pp-compare">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Side by side</span>
            <h2>How the three products compare</h2>
            <p>The same parameters for each product, so you can see the differences at a glance.</p>
          </Reveal>
          <CompareTable />
        </div>
      </section>

      <section className="section pp-fit">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Finding your fit</span>
            <h2>Which product sounds like you?</h2>
            <p>Start from what you want to achieve. Many investors also combine products to blend styles.</p>
          </Reveal>
          <div className="pp-fit-grid">
            {FIT.map((f, i) => {
              const s = SERVICES.find((x) => x.id === f.id)
              return (
                <Reveal key={f.id} delay={i * 90} className={`pp-fit-card tone-${s.color}`}>
                  <Icon name="chat" size={22} className="pp-fit-ic" />
                  <p className="pp-fit-q">“{f.want}”</p>
                  <div className="pp-fit-a">
                    <span>Consider</span>
                    <b>{s.name}</b>
                  </div>
                  <a href={`#pp-${s.id}`} className="link" onClick={jump(`pp-${s.id}`)}>
                    Read about {s.name} <Icon name="arrow" size={14} />
                  </a>
                </Reveal>
              )
            })}
          </div>
          <p className="product-disclaimer">
            <Icon name="alert" size={16} /> Investments in the securities market are subject to market risks. Returns
            are not guaranteed. Risk levels are indicative and for comparison only. We provide research only and do not
            manage funds or execute trades. Please read all related documents carefully before investing.
          </p>
        </div>
      </section>
    </div>
  )
}
