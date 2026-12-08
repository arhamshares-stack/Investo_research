import { useEffect } from 'react'
import { FIRM, SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'
import { DeliverableCards } from './Sections.jsx'
import UpNext from './UpNext.jsx'

const DOT = { green: 'green', teal: 'navy', lime: 'gold' }

/* Dedicated page for one product, shown at #/product/<id>. */
export default function ProductPage({ id, onEnquire }) {
  const i = Math.max(0, SERVICES.findIndex((x) => x.id === id))
  const s = SERVICES[i]
  const nextP = SERVICES[(i + 1) % SERVICES.length]
  const others = SERVICES.filter((x) => x.id !== s.id)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${s.name} · ${FIRM.brand}`
    return () => {
      document.title = `${FIRM.brand} | ${FIRM.tagline}`
    }
  }, [s])

  const profile = [
    ['Risk Profile', s.risk],
    ['Approach', s.approach],
    ['Horizon', s.horizon],
    ...s.stats.map((x) => [x.k, x.v]),
  ]

  return (
    <div className={`pd tone-${s.color}`}>
      {/* Masthead */}
      <section className="band band-white pd-head">
        <div className="container">
          <div className="pd-bar">
            <div className="seg" role="tablist" aria-label="Products">
              {SERVICES.map((x) => (
                <a key={x.id} href={`#/product/${x.id}`} className={x.id === s.id ? 'is-on' : ''} aria-current={x.id === s.id ? 'page' : undefined}>
                  {x.name}
                </a>
              ))}
            </div>
            <div className="pd-links">
              <a href="#/products/compare">
                <Icon name="table" size={14} /> Comparison Matrix
              </a>
              <span aria-hidden="true">/</span>
              <a href="#/matcher">
                <Icon name="gauge" size={14} /> Matcher Quiz
              </a>
            </div>
          </div>

          <div className="pd-hero">
            <Reveal>
              <p className="mono pd-eyebrow">Arham Quant · Research Product {s.number}</p>
              <h1>{s.name}</h1>
              <p className="pd-tagline">{s.short}</p>
              <p className="lead">{s.subtitle}</p>
              <div className="pd-actions">
                <a href="#contact" className="btn btn-primary" onClick={() => onEnquire(s.name)}>
                  Enquire About {s.name} <Icon name="arrow" size={16} />
                </a>
                <a href="#/products/compare" className="btn btn-outline">
                  Compare in Matrix <Icon name="table" size={15} />
                </a>
              </div>
            </Reveal>
            <Reveal delay={80} className="ledger">
              <p className="mono ledger-h">Product Profile</p>
              <dl>
                {profile.map(([k, v]) => (
                  <div key={k}>
                    <dt className="mono">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="band band-soft">
        <div className="container pd-over">
          <Reveal className="pd-over-l">
            <p className="mono pd-eyebrow">Product Overview</p>
            <h2 className="h3">{s.tag}</h2>
            {s.about.map((p) => (
              <p key={p.slice(0, 24)} className="body">
                {p}
              </p>
            ))}
            <div className="pd-role">
              <p className="mono">{s.roleLabel}</p>
              <p>{s.role}</p>
            </div>
          </Reveal>
          <Reveal delay={80} className="pd-hl">
            <p className="mono">{s.featuresLabel}</p>
            <ul>
              {s.features.map((f) => (
                <li key={f}>
                  <Icon name="checkCircle" size={17} /> <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Research sequence */}
      <section className="band band-white">
        <div className="container">
          <Reveal className="pd-sec-head">
            <div>
              <p className="mono pd-eyebrow">Research Sequence</p>
              <h2 className="h3">How {s.name} Is Constructed &amp; Reviewed</h2>
            </div>
            <p className="mono pd-cov">{s.coverage.join(' · ')}</p>
          </Reveal>
          <ol className="pd-steps">
            {s.process.map((p, n) => (
              <Reveal as="li" key={p.t} delay={n * 60} className="pd-step">
                <span className="mono">Step 0{n + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Deliverables */}
      <section className="band band-soft">
        <div className="container">
          <Reveal className="pd-sec-head">
            <div>
              <p className="mono kicker-green">Subscriber Research Delivery</p>
              <h2 className="h3">What Every {s.name} Subscription Includes</h2>
            </div>
          </Reveal>
          <DeliverableCards />
          <p className="disclaimer-line">
            <Icon name="alert" size={15} /> Investments in the securities market are subject to market risks. Returns are
            not guaranteed. We provide research only and do not manage funds or execute trades.
          </p>
        </div>
      </section>

      <UpNext
        label={`Up Next · Research Product ${nextP.number}`}
        title={nextP.name}
        text={nextP.subtitle}
        cta={`Explore ${nextP.name}`}
        href={`#/product/${nextP.id}`}
        items={[
          ...others.map((o) => ({ title: `${o.name} · ${o.nick}`, text: o.short, href: `#/product/${o.id}`, tone: DOT[o.color] })),
          { title: 'Product Comparison Matrix', text: 'Compare SANKALP, EDGE and SHIFT side by side.', href: '#/products/compare', tone: 'teal' },
          { title: 'Product Matcher Quiz', text: '3-step alignment across objective, style and portfolio usage.', href: '#/matcher', tone: 'green' },
        ]}
      />
    </div>
  )
}
