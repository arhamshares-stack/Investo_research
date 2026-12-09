import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

/* Homepage "Our Products" teaser. Deliberately names no product, so the range can grow
   without touching this section; each product has its own page under the Products menu. */
const WAYS = [
  {
    icon: 'table',
    tone: 'navy',
    title: 'Compare our products',
    text: 'Every product side by side: approach, holdings, horizon and risk.',
    href: '#/compare',
  },
  {
    icon: 'gauge',
    tone: 'green',
    title: 'Find your perfect product',
    text: 'Answer a few quick questions and get matched to the research that suits you.',
    href: '#/matcher',
  },
  {
    icon: 'chat',
    tone: 'gold',
    title: 'Talk to our research desk',
    text: 'Not sure yet? Send a private enquiry and we will guide you.',
    href: '#contact',
    scroll: 'contact',
  },
]

export default function OurProducts() {
  const go = (e, id) => {
    if (!id) return
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className="band band-petrol upnext">
      <div className="container">
        <Reveal className="op-card">
          <div className="op-head">
            <p className="mono kicker-green">Up Next · Our Products</p>
            <h2>Research products for every kind of investor.</h2>
            <p className="body">
              Each product follows its own research process, holding style and time horizon, and the range keeps
              growing. Explore each one from the Products menu, or start with one of these.
            </p>
          </div>
          <ul className="op-ways">
            {WAYS.map((w, i) => (
              <li key={w.title}>
                <a href={w.href} className={`op-way op-${w.tone}`} onClick={(e) => go(e, w.scroll)}>
                  <span className="op-top">
                    <i className="op-ic">
                      <Icon name={w.icon} size={20} />
                    </i>
                    <span className="mono op-n">0{i + 1}</span>
                  </span>
                  <b>{w.title}</b>
                  <small>{w.text}</small>
                  <span className="op-go">
                    Open <Icon name="arrow" size={15} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
