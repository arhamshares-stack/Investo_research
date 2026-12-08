import { DELIVERABLES, EXPECT } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// Five numbered deliverable cards. Used on the homepage and on each product page.
export function DeliverableCards() {
  return (
    <ol className="deliv-grid">
      {DELIVERABLES.map((d, i) => (
        <Reveal as="li" key={d.title} delay={i * 60} className="deliv">
          <span className="deliv-top">
            <span className="deliv-ic">
              <Icon name={d.icon} size={18} />
            </span>
            <span className="mono deliv-n">0{i + 1}</span>
          </span>
          <h3>{d.title}</h3>
          <p>{d.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}

export function Deliverables() {
  return (
    <section id="deliverables" className="band band-petrol">
      <div className="container">
        <Reveal className="intro">
          <span className="badge badge-green">Subscriber Research Delivery</span>
          <h2 className="h2">What you get as a client.</h2>
          <p className="lead">
            Our research doesn’t stop at the first report. Every company or ETF we cover is tracked against its thesis.
          </p>
        </Reveal>
        <DeliverableCards />
      </div>
    </section>
  )
}

export function Expectations() {
  return (
    <section id="expectations" className="band band-white">
      <div className="container">
        <Reveal className="intro">
          <span className="badge badge-gold">Client Expectations</span>
          <h2 className="h2">Clear about what we do, and what we don’t.</h2>
        </Reveal>

        <div className="expect-grid">
          <Reveal className="expect is-yes">
            <p className="mono expect-lab">What you can expect</p>
            <ul>
              {EXPECT.can.map((t) => (
                <li key={t}>
                  <Icon name="checkCircle" size={17} /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80} className="expect is-no">
            <p className="mono expect-lab">Regulatory boundaries · what we do not offer</p>
            <ul>
              {EXPECT.cannot.map((t) => (
                <li key={t}>
                  <Icon name="xCircle" size={17} /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="note-gold note-row">
          <Icon name="scale" size={20} />
          <span>
            <b>We provide research and analysis only.</b> Returns are not guaranteed. We do not manage your money or
            operate your trading account. Every investment decision and every trade remains under your control.
          </span>
        </Reveal>
      </div>
    </section>
  )
}
