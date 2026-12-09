import { useEffect, useState } from 'react'
import { COMPARE, FIRM, FIT, SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'
import UpNext from './UpNext.jsx'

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

/* One product: its card stays put on the left while the explanation scrolls past on the right.
   Used, with `detail`, as the main block of each product's own page (#/product/<id>). */
export function ProductBlock({ s, i, onEnquire, detail = false }) {
  // "#contact" is a homepage section: the router opens the homepage at the enquiry desk.
  const enquire = () => onEnquire(s.name)
  const Name = detail ? 'h1' : 'h2'
  return (
    <section
      id={`pp-${s.id}`}
      className={`pp-prod tone-${s.color} ${i % 2 && !detail ? 'is-flip' : ''} ${detail ? 'is-detail' : ''}`}
    >
      <div className="container pp-prod-grid">
        <Reveal className="pp-id">
          <span className="pp-id-n" aria-hidden="true">
            0{i + 1}
          </span>
          <span className="pp-id-icon">
            <Icon name={s.icon} size={26} />
          </span>
          <span className="pp-id-kind">{s.kind}</span>
          <Name>{s.name}</Name>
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
            {detail && (
              <div>
                <dt>Approach</dt>
                <dd>{s.approach}</dd>
              </div>
            )}
            <div>
              <dt>Risk</dt>
              <dd>
                <RiskMeter level={s.riskLevel} label={s.risk} />
              </dd>
            </div>
          </dl>
          {detail && (
            <div className="pp-id-cta">
              <a href="#contact" className="btn btn-primary" onClick={enquire}>
                Enquire About {s.name} <Icon name="arrow" size={16} />
              </a>
              <a href="#/compare" className="link">
                <Icon name="table" size={14} /> Compare in Matrix
              </a>
            </div>
          )}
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
              <b>{detail ? s.roleLabel : 'Who it is for'}</b>
              <p>{s.role}</p>
            </div>
          </Reveal>

          <Reveal>
            <h4 className="pp-sub">{detail ? s.featuresLabel : 'Key highlights'}</h4>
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

          {detail ? (
            <Reveal className="pp-cov">
              {s.coverage.map((c) => (
                <span key={c} className="mono">
                  {c}
                </span>
              ))}
            </Reveal>
          ) : (
            <Reveal className="pp-actions">
              <a href={`#/product/${s.id}`} className="btn btn-primary btn-sm">
                Full {s.name} details <Icon name="arrow" size={16} />
              </a>
              <a href="#contact" className="link" onClick={enquire}>
                Enquire about {s.name} <Icon name="arrow" size={14} />
              </a>
            </Reveal>
          )}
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

/* The Product Comparison Matrix page (#/compare): the three products side by side, plus "finding your fit". */
export default function Compare() {
  useEffect(() => {
    document.title = `Product Comparison Matrix · ${FIRM.brand}`
    return () => {
      document.title = `${FIRM.brand} | ${FIRM.tagline}`
    }
  }, [])

  return (
    <div className="pp">
      <section className="pp-hero band band-white page-head">
        <div className="container pp-hero-inner">
          <p className="mono kicker-gold">Arham Quant · Product Comparison Matrix</p>
          <h1 className="h1">
            SANKALP vs. EDGE vs. SHIFT. <span className="t-green">At a glance.</span>
          </h1>
          <p className="lead">
            The same core parameters for each research product, so the differences are easy to see. Hover over a column
            to highlight it, or open any product for the full explanation.
          </p>
          <div className="pp-hero-links">
            {SERVICES.map((s) => (
              <a key={s.id} href={`#/product/${s.id}`} className={`chip-link tone-${s.color}`}>
                <i
                  className={`dot dot-${s.color === 'teal' ? 'navy' : s.color === 'lime' ? 'gold' : 'green'}`}
                  aria-hidden="true"
                />{' '}
                {s.name} <Icon name="arrow" size={14} />
              </a>
            ))}
            <a href="#/matcher" className="chip-link is-gold">
              <Icon name="gauge" size={14} /> Find Your Perfect Product
            </a>
          </div>
        </div>
      </section>

      <section id="pp-compare" className="band band-soft pp-compare">
        <div className="container">
          <CompareTable />
        </div>
      </section>

      <section className="band band-white pp-fit">
        <div className="container">
          <Reveal className="intro">
            <span className="badge badge-gold">Finding your fit</span>
            <h2 className="h2">Which product sounds like you?</h2>
            <p className="lead">
              Start from what you want to achieve. Many investors also combine products to blend styles.
            </p>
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
                  <a href={`#/product/${s.id}`} className="link">
                    Read about {s.name} <Icon name="arrow" size={14} />
                  </a>
                </Reveal>
              )
            })}
          </div>
          <p className="disclaimer-line">
            <Icon name="alert" size={15} /> Investments in the securities market are subject to market risks. Returns
            are not guaranteed. Risk levels are indicative and for comparison only. We provide research only and do not
            manage funds or execute trades. Please read all related documents carefully before investing.
          </p>
        </div>
      </section>

      <UpNext
        label="Up Next · Research Products"
        title="Find Your Perfect Product"
        text="Answer three quick questions to discover which Arham Quant research product—or combination of products—aligns with your preferred investment style."
        cta="Find Your Perfect Product"
        href="#/matcher"
        items={[
          {
            title: 'Portfolio Objectives',
            text: 'Long-term compounding, growth momentum, contrarian themes, or a blend.',
            href: '#/matcher',
            tone: 'green',
          },
          {
            title: 'Preferred Investment Style',
            text: 'Fundamental, fundamental + momentum, or thematic & contrarian.',
            href: '#/matcher',
            tone: 'navy',
          },
          {
            title: 'Single Products & Combinations',
            text: 'SANKALP, EDGE, SHIFT, or a multi-product combination.',
            href: '#/matcher',
            tone: 'gold',
          },
        ]}
      />
    </div>
  )
}
