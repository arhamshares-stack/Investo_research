import { useEffect } from 'react'
import { FIRM, SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'
import { ProductBlock } from './Products.jsx'
import { DeliverableCards } from './Sections.jsx'
import UpNext from './UpNext.jsx'

const DOT = { green: 'green', teal: 'navy', lime: 'gold' }

/* Dedicated page for one product (#/product/<id>): the product card stays on the left
   while its explanation scrolls on the right, then deliverables and what to explore next. */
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

  return (
    <div className={`pd tone-${s.color}`}>
      <div className="pd-top">
        <div className="container pd-bar">
          <div className="seg" aria-label="Our products">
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
              <Icon name="gauge" size={14} /> Find Your Perfect Product
            </a>
          </div>
        </div>
      </div>

      <ProductBlock key={s.id} s={s} i={i} onEnquire={onEnquire} detail />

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
          { title: 'Find Your Perfect Product', text: 'Answer 3 quick questions to see which product suits you.', href: '#/matcher', tone: 'green' },
        ]}
      />
    </div>
  )
}
