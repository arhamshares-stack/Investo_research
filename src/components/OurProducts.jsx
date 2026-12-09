import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'
import { NAV } from '../data.js'

/* Homepage "Our Products" teaser. Deliberately names no product, so the range can grow
   without touching this section; each product has its own page under the Products menu. */
// "Explore" opens the first product in the Products menu, so it follows the menu as products are added.
const FIRST_PRODUCT = NAV[1].items.find((it) => it.children)?.children[0]?.href || '#/compare'

const WAYS = [
  {
    icon: 'trend',
    tone: 'green',
    title: 'Explore our products',
    text: 'Read how each product works: its research process, holdings and who it suits.',
    href: FIRST_PRODUCT,
  },
  {
    icon: 'table',
    tone: 'navy',
    title: 'Compare our products',
    text: 'Every product side by side: approach, holdings, horizon and risk.',
    href: '#/compare',
  },
  {
    icon: 'gauge',
    tone: 'gold',
    title: 'Find suitable product for you',
    text: 'Answer a few quick questions and get matched to the research that suits you.',
    href: '#/matcher',
  },
]

export default function OurProducts() {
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
                <a href={w.href} className={`op-way op-${w.tone}`}>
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
